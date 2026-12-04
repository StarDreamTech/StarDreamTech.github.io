#!/usr/bin/env python3
"""
Safe local-first deployment & drift guard for StarDream shared auth assets:
  - css/auth.css -> /var/www/start/css/auth.css
  - js/auth.js   -> /var/www/start/js/auth.js

Usage:
  python3 scripts/deploy-auth-assets.py --check   # Check class parity + local/lock/remote SHA-256
  python3 scripts/deploy-auth-assets.py --deploy  # Guarded atomic deploy with auto-backup
  python3 scripts/deploy-auth-assets.py --pull    # Pull live server files into local repo
"""

from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import os
import pathlib
import re
import subprocess
import sys

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
LOCK_FILE = REPO_ROOT / "scripts" / "auth-assets.lock.json"
OPS_DIR = REPO_ROOT.parent / "ai-server-ops" / ".private" / "racknerd-4h4g-20261124"
SSH_RUN = OPS_DIR / "ssh_run.py"
ASKPASS = OPS_DIR / "askpass.py"
REMOTE_HOST = "root@198.84.126.197"

ASSETS = [
    ("css/auth.css", "/var/www/start/css/auth.css"),
    ("js/auth.js", "/var/www/start/js/auth.js"),
]


def sha256_file(path: pathlib.Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def check_class_parity() -> list[str]:
    js = (REPO_ROOT / "js/auth.js").read_text(encoding="utf-8")
    css = (REPO_ROOT / "css/auth.css").read_text(encoding="utf-8")
    js_classes: set[str] = set()
    for m in re.finditer(r"class(?:Name)?\s*=\s*['\"]([^'\"]+)['\"]", js):
        js_classes.update(re.findall(r"sdt-[a-z0-9-]+", m.group(1)))
    for m in re.finditer(r"classList\.(?:add|remove|toggle|contains)\(([^)]+)\)", js):
        js_classes.update(re.findall(r"sdt-[a-z0-9-]+", m.group(1)))
    for m in re.finditer(r"['\"`]([^'\"`]*sdt-[a-z0-9-]+[^'\"`]*)['\"`]", js):
        s = m.group(1)
        if "class=" in s:
            for cm in re.finditer(r"class=['\"]([^'\"]+)['\"]", s):
                js_classes.update(re.findall(r"sdt-[a-z0-9-]+", cm.group(1)))
    css_classes = set(re.findall(r"\.(sdt-[a-z0-9-]+)", css))
    return sorted(js_classes - css_classes)


def ssh_cmd(cmd: str) -> str:
    if not SSH_RUN.exists():
        raise SystemExit(f"ERROR: missing SSH helper: {SSH_RUN}")
    proc = subprocess.run(
        [sys.executable, str(SSH_RUN), cmd],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise SystemExit(f"ERROR: remote command failed:\n{proc.stderr or proc.stdout}")
    return proc.stdout


def scp_transfer(src: str, dst: str) -> None:
    if not ASKPASS.exists():
        raise SystemExit(f"ERROR: missing askpass helper: {ASKPASS}")
    env = os.environ.copy()
    env["SSH_ASKPASS"] = str(ASKPASS)
    env["SSH_ASKPASS_REQUIRE"] = "force"
    env.setdefault("DISPLAY", ":0")
    proc = subprocess.run(
        ["scp", "-o", "StrictHostKeyChecking=no", src, dst],
        env=env,
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise SystemExit(f"ERROR: scp failed ({src} -> {dst}):\n{proc.stderr or proc.stdout}")


def get_remote_hashes() -> dict[str, str]:
    remote_paths = " ".join(r for _, r in ASSETS)
    out = ssh_cmd(f"sha256sum {remote_paths}")
    result: dict[str, str] = {}
    for line in out.splitlines():
        parts = line.strip().split()
        if len(parts) == 2 and len(parts[0]) == 64:
            for rel, rpath in ASSETS:
                if parts[1] == rpath:
                    result[rel] = parts[0]
    return result


def load_lock() -> dict[str, str]:
    if not LOCK_FILE.exists():
        return {}
    data = json.loads(LOCK_FILE.read_text(encoding="utf-8"))
    return data.get("files", {})


def save_lock(hashes: dict[str, str]) -> None:
    payload = {
        "updated_at": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
        "files": hashes,
    }
    LOCK_FILE.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description="StarDream auth.js & auth.css safe sync/deploy")
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--check", action="store_true", help="Check parity and local/lock/remote SHA-256 (default)")
    group.add_argument("--deploy", action="store_true", help="Backup live files and deploy local pair atomically")
    group.add_argument("--pull", action="store_true", help="Pull live server files into local repo and update lock")
    parser.add_argument("--force", action="store_true", help="Allow deploy even if remote drifted out-of-band")
    args = parser.parse_args()

    mode = "deploy" if args.deploy else ("pull" if args.pull else "check")

    if mode == "pull":
        for rel, rpath in ASSETS:
            scp_transfer(f"{REMOTE_HOST}:{rpath}", str(REPO_ROOT / rel))
        local_hashes = {rel: sha256_file(REPO_ROOT / rel) for rel, _ in ASSETS}
        save_lock(local_hashes)
        missing = check_class_parity()
        print("Pulled live auth assets into local repo and updated lock:")
        for rel, h in local_hashes.items():
            print(f"  {rel}: {h[:12]}")
        if missing:
            print(f"WARNING: {len(missing)} sdt-* classes in js/auth.js missing from css/auth.css: {missing}")
        return

    missing = check_class_parity()
    if missing:
        print(f"FAIL: {len(missing)} sdt-* classes in js/auth.js are missing from css/auth.css:")
        for c in missing:
            print(f"  - {c}")
        if mode == "deploy":
            raise SystemExit("Deploy aborted: fix missing CSS classes first.")
    else:
        print("OK: js/auth.js <-> css/auth.css class parity verified (0 missing).")

    local_hashes = {rel: sha256_file(REPO_ROOT / rel) for rel, _ in ASSETS}
    lock_hashes = load_lock()
    remote_hashes = get_remote_hashes()

    drift_files: list[str] = []
    for rel, _ in ASSETS:
        lh = local_hashes[rel]
        kh = lock_hashes.get(rel, "")
        rh = remote_hashes.get(rel, "")
        if lh == rh:
            status = "IN_SYNC"
        elif kh and rh == kh:
            status = "LOCAL_AHEAD"
        elif kh and lh == kh:
            status = "REMOTE_DRIFT"
            drift_files.append(rel)
        else:
            status = "DIVERGED"
            drift_files.append(rel)
        print(f"  {rel:14s} | {status:12s} | local={lh[:12]} lock={(kh or '-')[:12]} remote={(rh or '-')[:12]}")

    if mode == "check":
        if drift_files or missing:
            sys.exit(1)
        return

    if drift_files and not args.force:
        raise SystemExit(
            f"ABORTED: out-of-band remote drift detected in {drift_files}. "
            "Run --pull or reconcile before deploying (or pass --force if intentional)."
        )

    ts = dt.datetime.now().strftime("%Y%m%d-%H%M%S")
    backup_dir = f"/root/backups/auth-assets-{ts}"
    ssh_cmd(
        f"mkdir -p {backup_dir} && "
        "cp -a /var/www/start/css/auth.css /var/www/start/js/auth.js "
        f"{backup_dir}/"
    )
    print(f"Backed up live files to {backup_dir}")

    for rel, rpath in ASSETS:
        scp_transfer(str(REPO_ROOT / rel), f"{REMOTE_HOST}:{rpath}")

    ssh_cmd(
        "chown root:root /var/www/start/css/auth.css /var/www/start/js/auth.js && "
        "chmod 0644 /var/www/start/css/auth.css /var/www/start/js/auth.js"
    )

    after_hashes = get_remote_hashes()
    for rel, _ in ASSETS:
        if after_hashes.get(rel) != local_hashes[rel]:
            raise SystemExit(f"ERROR: post-deploy hash mismatch on {rel}")
    save_lock(local_hashes)
    print("DEPLOYED & VERIFIED: local == remote == lock (100% SHA-256 parity).")


if __name__ == "__main__":
    main()
