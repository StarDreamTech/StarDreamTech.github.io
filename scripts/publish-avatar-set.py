"""Check and publish a new immutable avatar directory before deploying auth.js."""
import hashlib
import importlib.util
import pathlib
import re
import sys
import tarfile
import tempfile

root = pathlib.Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('auth_assets', root / 'scripts/deploy-auth-assets.py')
ops = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ops)


def main(version):
    if not re.fullmatch(r'stardream-v[0-9]+', version):
        sys.exit('Expected a version like stardream-v1')
    source = root / 'imgs/avatars' / version
    files = sorted(source.iterdir())
    svg = {p.stem for p in files if p.suffix == '.svg'}
    if not svg or svg != {p.stem for p in files if p.suffix == '.png'}:
        sys.exit('Every SVG must have a PNG partner')
    for p in files:
        if p.is_symlink() or not re.fullmatch(r'[a-z0-9-]+\.(svg|png)', p.name):
            sys.exit('Unexpected entry in avatar directory')
    manifest = ''.join(f'{ops.sha256_file(p)}  {p.name}\n' for p in files)
    digest = hashlib.sha256(manifest.encode()).hexdigest()
    base = '/var/www/start/imgs/avatars'
    dest = f'{base}/{version}'
    verify = f'test "$(sha256sum *.png *.svg | LC_ALL=C sort -k2 | sha256sum | cut -d" " -f1)" = {digest}'
    # Keep the digest order identical to the name-sorted file list.
    if ops.ssh_cmd(f'if test -e {dest}; then echo present; fi').strip() == 'present':
        ops.ssh_cmd(f'cd {dest} && {verify}')
        print('Already published and verified', version)
        return
    with tempfile.TemporaryDirectory() as d:
        archive = pathlib.Path(d) / 'art.tar.gz'
        with tarfile.open(archive, 'w:gz') as tar:
            for f in files:
                tar.add(f, arcname=f.name)
        remote = ops.ssh_cmd('mktemp /tmp/sdt-avatars-XXXXXXXX').strip()
        if not re.fullmatch(r'/tmp/sdt-avatars-[a-zA-Z0-9]+', remote):
            sys.exit('Invalid staging path')
        try:
            ops.scp_transfer(str(archive), f'{ops.REMOTE_HOST}:{remote}')
            ops.ssh_cmd(f'''set -eu
echo "{ops.sha256_file(archive)}  {remote}" | sha256sum -c -
cd {base}
stage=$(mktemp -d .avatar-set-XXXXXXXX)
trap 'rm -f "$stage"/*.svg "$stage"/*.png; rmdir "$stage"' EXIT
tar --no-same-owner -xzf {remote} -C "$stage"
chmod 755 "$stage"
chmod 644 "$stage"/*
(cd "$stage" && {verify})
test ! -e {dest}
mv -T "$stage" {dest}
trap - EXIT''')
        finally:
            ops.ssh_cmd(f'rm -f {remote}')
    print('Published and verified', len(svg), 'pairs', version)


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('Usage: publish-avatar-set.py stardream-v1')
    main(sys.argv[1])
