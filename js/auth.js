(() => {
  const API_BASE = 'https://api.stardreamfly.com';
  const isEn = document.documentElement.lang === 'en';
  const T = isEn ? {
    signIn: 'Sign in',
    loginTitle: 'Sign in to StarDreamTech',
    tabCode: 'Email code',
    tabPassword: 'Password',
    loginSubCode: 'Passwordless email verification. First sign-in creates your unified StarDream account automatically.',
    loginSubPwd: 'Sign in with your email or @ID and password (supports legacy StarDream passwords).',
    resetTitle: 'Reset password',
    resetSub: 'Verify with StarLock to receive a 6-digit reset code via email, then set a new password.',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    identLabel: 'Email or @ID',
    identPlaceholder: 'you@example.com or @handle',
    pwdLabel: 'Password',
    pwdPlaceholder: 'Enter your password',
    newPwdLabel: 'New password (8–128 chars)',
    newPwdPlaceholder: 'At least 8 characters',
    curPwdLabel: 'Current password',
    curPwdPlaceholder: 'Enter current password',
    codeLabel: '6-digit verification code',
    codePlaceholder: 'Enter 6-digit code',
    sendCode: 'Send code',
    sending: 'Verifying…',
    resendIn: s => `${s}s`,
    submitLogin: 'Sign in / Register',
    submitPwdLogin: 'Sign in',
    submitReset: 'Reset password & sign in',
    submitting: 'Please wait…',
    forgotPwd: 'Forgot password?',
    inviteLabel: 'Invite code (optional)',
    invitePlaceholder: 'Filled in from a referral link',
    backToLogin: '← Back to sign in',
    codeSent: 'Verification code sent. Check your inbox (valid for 5 min).',
    resetCodeSent: 'Password reset code sent. Check your inbox (valid for 5 min).',
    captchaFailed: 'StarLock verification did not complete. Please try again.',
    profileTitle: 'Account & Profile',
    uploadAvatar: 'Upload avatar',
    resetAvatar: 'Reset',
    handleLabel: 'Unique ID (@handle)',
    handlePlaceholder: 'e.g. star_traveler',
    handleOk: 'Available',
    nickLabel: 'Nickname',
    nickPlaceholder: 'Display name (1–32 chars)',
    sigLabel: 'Bio / Signature',
    sigPlaceholder: 'One-line tagline (optional)',
    introLabel: 'About',
    introPlaceholder: 'A short introduction (optional)',
    save: 'Save changes',
    saving: 'Saving…',
    saved: 'Profile updated.',
    avatarSaved: 'Avatar updated.',
    pwdSectionSet: 'Set a login password',
    pwdSectionChange: 'Change password',
    pwdSaveBtn: 'Update password',
    pwdSaved: 'Password updated.',
    lastLogin: 'Last used',
    oauthSep: 'or continue with',
    oauthGitHub: 'GitHub',
    oauthGoogle: 'Google',
    oauthSection: 'Connected accounts',
    oauthBound: 'Connected',
    oauthBind: 'Connect',
    oauthUnbind: 'Disconnect',
    oauthBoundMsg: 'Third-party account connected.',
    oauthUnboundMsg: 'Third-party account disconnected.',
    oauthErrMap: {
      OAUTH_DENIED: 'Sign-in was cancelled.',
      OAUTH_STATE_MISSING: 'Sign-in session expired. Please try again.',
      OAUTH_STATE_INVALID: 'Sign-in session expired. Please try again.',
      OAUTH_STATE_MISMATCH: 'Sign-in verification failed. Please try again.',
      IDENTITY_ALREADY_BOUND: 'This third-party account is already linked to another StarDream account.',
      PROVIDER_ALREADY_BOUND: 'Your account already has a linked account on this platform.',
      PROVIDER_CONFLICT: 'The account with this email is already linked to a different profile on this platform.',
    },
    signOut: 'Sign out',
    signOutAll: 'Sign out all devices',
    netErr: 'Network error. Please try again.',
  } : {
    signIn: '登录',
    loginTitle: '登录星梦账号',
    tabCode: '邮箱验证码',
    tabPassword: '密码登录',
    loginSubCode: '输入邮箱获取 6 位验证码登录，首次登录自动创建统一账号；发信前需通过星锁人机验证。',
    loginSubPwd: '使用邮箱或唯一 @ID 与密码登录（已兼容老网站星梦启航原密码）。',
    resetTitle: '找回 / 重置密码',
    resetSub: '输入注册邮箱并通过星锁人机验证获取 6 位重置码，即可设置新密码并自动登录。',
    emailLabel: '邮箱地址',
    emailPlaceholder: 'you@example.com',
    identLabel: '邮箱或唯一 @ID',
    identPlaceholder: 'you@example.com 或 @handle',
    pwdLabel: '密码',
    pwdPlaceholder: '输入登录密码',
    newPwdLabel: '新密码（8~128 位）',
    newPwdPlaceholder: '至少 8 位字符',
    curPwdLabel: '当前密码',
    curPwdPlaceholder: '输入当前密码',
    codeLabel: '6 位邮箱验证码',
    codePlaceholder: '输入 6 位数字验证码',
    sendCode: '获取验证码',
    sending: '验证中…',
    resendIn: s => `${s}s 后重发`,
    submitLogin: '登录 / 注册',
    submitPwdLogin: '立即登录',
    submitReset: '重置密码并登录',
    submitting: '处理中…',
    forgotPwd: '忘记密码？',
    inviteLabel: '邀请码（选填）',
    invitePlaceholder: '从推荐链接打开会自动填上',
    backToLogin: '← 返回登录',
    codeSent: '验证码已发送至邮箱（5 分钟内有效），请注意查收。',
    resetCodeSent: '重置密码验证码已发送至邮箱（5 分钟内有效），请注意查收。',
    captchaFailed: '星锁人机验证未完成，请重试。',
    profileTitle: '星梦账号资料',
    uploadAvatar: '上传头像',
    resetAvatar: '恢复默认',
    handleLabel: '唯一 ID（@handle）',
    handlePlaceholder: '3~24 位字母开头，如 star_traveler',
    handleOk: '该唯一 ID 可用',
    nickLabel: '昵称',
    nickPlaceholder: '显示昵称（1~32 字）',
    sigLabel: '个性签名',
    sigPlaceholder: '一句话介绍自己（选填）',
    introLabel: '个人简介',
    introPlaceholder: '更多介绍（选填）',
    save: '保存资料',
    saving: '保存中…',
    saved: '资料已保存。',
    avatarSaved: '头像已更新。',
    pwdSectionSet: '设置登录密码',
    pwdSectionChange: '修改登录密码',
    pwdSaveBtn: '保存密码',
    pwdSaved: '密码已更新。',
    lastLogin: '上次使用',
    oauthSep: '或使用以下方式登录',
    oauthGitHub: 'GitHub 登录',
    oauthGoogle: 'Google 登录',
    oauthSection: '第三方账号绑定',
    oauthBound: '已绑定',
    oauthBind: '绑定',
    oauthUnbind: '解绑',
    oauthBoundMsg: '第三方账号绑定成功。',
    oauthUnboundMsg: '已解除第三方账号绑定。',
    oauthErrMap: {
      OAUTH_DENIED: '已取消第三方授权登录。',
      OAUTH_STATE_MISSING: '授权状态已过期，请重新点击登录。',
      OAUTH_STATE_INVALID: '授权状态已过期，请重新点击登录。',
      OAUTH_STATE_MISMATCH: '授权校验未通过，请重试。',
      IDENTITY_ALREADY_BOUND: '该第三方账号已绑定其他星梦账号。',
      PROVIDER_ALREADY_BOUND: '当前账号已绑定该平台，请先解绑。',
      PROVIDER_CONFLICT: '该邮箱对应的星梦账号已绑定另一个同平台账号，请先用邮箱登录后管理绑定。',
    },
    signOut: '退出登录',
    signOutAll: '退出全部设备',
    netErr: '网络请求失败，请稍后重试。',
  };

  let currentUser = null;
  let pendingPreference = null;
  let oauthProviders = { github: false, google: false };
  let cooldownTimer = 0;
  let cooldownLeft = 0;
  const sdkLoads = new Map();
  let starlockWidget = null;
  let handleCheckTimer = 0;

  const GITHUB_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>';
  const GOOGLE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.64v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.9Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.02c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.27v3.12A12 12 0 0 0 12 24Z"/><path fill="#FBBC05" d="M5.28 14.26A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.26V6.62H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4.01-3.12Z"/><path fill="#EA4335" d="M12 4.78c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4.01 3.12C6.23 6.89 8.88 4.78 12 4.78Z"/></svg>';

  function readCookie(name) {
    const prefix = name + '=';
    try {
      for (const part of document.cookie.split('; ')) {
        if (part.startsWith(prefix)) return decodeURIComponent(part.slice(prefix.length));
      }
    } catch { /* A blocked or malformed cookie must not prevent opening the dialog. */ }
    return '';
  }
  function normalizeRef(raw) {
    const code = String(raw || '').trim().toLowerCase();
    if (code.length < 3 || code.length > 32 || code.includes('--')) return '';
    if (!/^[a-z0-9](?:[a-z0-9-]{1,30}[a-z0-9])?$/.test(code)) return '';
    return code;
  }
  function currentRef() {
    return normalizeRef(readCookie('sdt_ref'));
  }
  function writeSiteCookie(name, value, maxAge) {
    const host = location.hostname;
    const domain = (host === 'stardreamfly.com' || host.endsWith('.stardreamfly.com')) ? '; Domain=.stardreamfly.com' : '';
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    try {
      document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${domain}${secure}`;
    } catch { /* Browser preferences are optional. */ }
  }
  function writeRefCookie(code) {
    writeSiteCookie('sdt_ref', code, 30 * 24 * 3600);
  }

  // Display hints only. The single pending provider follows the API's ten-minute OAuth state.
  const LAST_LOGIN = 'sdt_last_login';
  const PENDING_LOGIN = 'sdt_login_pending';
  function loginHint(name) {
    const value = readCookie(name);
    return ['github', 'google', 'code', 'password'].includes(value) ? value : '';
  }
  function rememberLogin(method) {
    writeSiteCookie(LAST_LOGIN, method, 180 * 24 * 3600);
  }
  function lastLoginBadge() {
    return `<span class="sdt-last-login">${esc(T.lastLogin)}</span>`;
  }
  function captureRef() {
    const params = new URLSearchParams(location.search);
    const pathMatch = location.pathname.match(/^\/r\/([^/]+)\/?$/);
    const code = normalizeRef(params.get('ref') || params.get('invite') || (pathMatch ? pathMatch[1] : ''));
    const hadParam = params.has('ref') || params.has('invite') || !!pathMatch;
    if (!code) {
      if (hadParam) {
        params.delete('ref');
        params.delete('invite');
        const qs = params.toString();
        history.replaceState(null, '', (pathMatch ? '/' : location.pathname) + (qs ? '?' + qs : '') + location.hash);
      }
      return;
    }
    writeRefCookie(code);
    const path = location.pathname + location.search;
    params.delete('ref');
    params.delete('invite');
    const qs = params.toString();
    history.replaceState(null, '', (pathMatch ? '/' : location.pathname) + (qs ? '?' + qs : '') + location.hash);
    fetch(API_BASE + '/v1/referrals/land', {
      method: 'POST',
      credentials: 'include',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, path }),
    }).catch(() => {});
  }
  captureRef();

  function oauthStartURL(provider, mode = 'login') {
    const avatar = mode === 'login' && parseModalHash()?.tab === 'avatar';
    // OAuth accepts the main origin. Return via the permanent legacy routes
    // so a sign-in on a term or post lands back on the same content.
    const section = location.hostname === 'blog.stardreamfly.com' ? 'blog'
      : location.hostname === 'wiki.stardreamfly.com' ? 'wiki' : '';
    const contentTarget = section
      ? 'https://stardreamfly.com/' + section + location.pathname + location.search
      : location.origin + location.pathname;
    const target = avatar && location.hostname !== 'stardreamfly.com'
      ? 'https://stardreamfly.com/' : contentTarget;
    const ret = encodeURIComponent(target + (avatar ? location.hash : ''));
    const ref = currentRef();
    const refQ = ref ? `&ref=${encodeURIComponent(ref)}` : '';
    return `${API_BASE}/v1/auth/oauth/${provider}/start?mode=${mode}&return_to=${ret}${refQ}`;
  }

  const navLinks = document.querySelector('.nav-links');
  if (!navLinks) return;

  const bellBtn = document.createElement('button');
  bellBtn.type = 'button';
  bellBtn.className = 'sdt-bell-btn';
  bellBtn.style.display = 'none';
  bellBtn.setAttribute('aria-label', isEn ? 'Inbox' : '站内信与公告');
  bellBtn.title = bellBtn.getAttribute('aria-label');
  bellBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span class="sdt-bell-dot" style="display:none">0</span>`;
  bellBtn.addEventListener('click', () => openProfileModal('inbox'));

  // 顶栏签到与铃铛对齐，提示和读屏标签保留签到状态。
  const checkinBtn = document.createElement('button');
  checkinBtn.type = 'button';
  checkinBtn.className = 'sdt-checkin-pill';
  checkinBtn.style.display = 'none';
  const CHECK_ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17M9 15l2 2 4-4"/></svg>';
  function setCheckin(done, range) {
    checkinBtn.classList.toggle('is-done', !!done);
    checkinBtn.disabled = !!done;
    checkinBtn.innerHTML = CHECK_ICO;
    checkinBtn.setAttribute('aria-label', done ? (isEn ? 'Checked in today' : '今天已签到') : (isEn ? 'Daily check-in' : '每日签到'));
    checkinBtn.title = done ? (isEn ? 'Checked in today. Come back tomorrow' : '今天已签到，明天再来') : (isEn ? 'Daily check-in' : `每日签到领星梦币 ${range || ''}`.trim());
  }
  async function refreshCheckin() {
    if (!currentUser) { checkinBtn.style.display = 'none'; return; }
    try {
      const p = await api('/v1/points/me');
      if (!p.can_checkin && !p.checked_in_today) { checkinBtn.style.display = 'none'; return; }
      setCheckin(p.checked_in_today, p.checkin_range);
      checkinBtn.style.display = 'inline-flex';
    } catch { checkinBtn.style.display = 'none'; }
  }
  checkinBtn.addEventListener('click', async () => {
    checkinBtn.disabled = true;
    try {
      const r = await api('/v1/points/checkin', { method: 'POST' });
      coinBurst(checkinBtn, '+' + r.reward);
      showToast((isEn ? 'Checked in! +' : '签到成功！+') + r.reward + (isEn ? ' coins' : ' 星梦币'), 'success');
      setCheckin(true);
    } catch (err) {
      showToast(err.message || T.netErr, 'error');
      refreshCheckin();
    }
  });
  navLinks.appendChild(checkinBtn);
  navLinks.appendChild(bellBtn);

  const navBtn = document.createElement('button');
  navBtn.type = 'button';
  navBtn.className = 'nav-auth-btn';
  navBtn.setAttribute('aria-haspopup', 'dialog');
  navLinks.appendChild(navBtn);

  const dialog = document.createElement('dialog');

  // ---- 条款同意：注册/登录（含 Google、GitHub）前必须勾选；记住在本机，换设备需重新勾选 ----
  const TERMS_URL = 'https://stardreamfly.com/terms/';
  const TERMS_KEY = 'sdt_terms_agreed_v1';
  function termsAgreed() {
    try { return localStorage.getItem(TERMS_KEY) === '1'; } catch (_) { return false; }
  }
  function bindTermsGuard() {
    const box = dialog.querySelector('#sdt-agree');
    if (!box) return;
    box.addEventListener('change', () => {
      try { box.checked ? localStorage.setItem(TERMS_KEY, '1') : localStorage.removeItem(TERMS_KEY); } catch (_) {}
      box.closest('.sdt-agree')?.classList.remove('is-shake');
    });
    if (dialog.dataset.termsBound) return;
    dialog.dataset.termsBound = '1';
    const block = e => {
      const agree = dialog.querySelector('#sdt-agree');
      if (!agree || agree.checked) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const row = agree.closest('.sdt-agree');
      row?.classList.remove('is-shake'); void row?.offsetWidth; row?.classList.add('is-shake');
      showMsg(dialog.querySelector('#sdt-login-msg'), isEn ? 'Please agree to the Terms first.' : '请先阅读并勾选同意用户条款', true);
    };
    dialog.addEventListener('click', e => {
      if (e.target.closest && e.target.closest('#sdt-send-btn, .sdt-oauth-btn')) block(e);
    }, true);
    dialog.addEventListener('submit', e => {
      if (e.target.id === 'sdt-login-form') block(e);
    }, true);
  }
  dialog.className = 'sdt-auth-dialog';
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'sdt-dialog-title');
  document.body.appendChild(dialog);

  const captchaSlot = document.createElement('div');
  captchaSlot.className = 'sdt-captcha-slot';
  captchaSlot.id = 'sdt-starlock-slot';
  document.body.appendChild(captchaSlot);

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function initials(u) {
    const s = (u?.nickname || u?.handle || u?.email || 'S').trim();
    return [...s][0]?.toUpperCase() || 'S';
  }
  function updateBellDot(count) {
    const dot = bellBtn.querySelector('.sdt-bell-dot');
    if (!dot) return;
    if (count > 0) {
      dot.textContent = count > 99 ? '99+' : String(count);
      dot.style.display = '';
    } else {
      dot.style.display = 'none';
    }
  }
  async function refreshBell() {
    if (!currentUser) { bellBtn.style.display = 'none'; return; }
    bellBtn.style.display = 'inline-flex';
    try {
      const d = await api('/v1/notifications?limit=1');
      updateBellDot(d.unread_count || 0);
    } catch {}
  }
  function renderNav() {
    // Share the permission bit only. The editor and API enforce publishing rights.
    if (location.hostname === 'blog.stardreamfly.com') {
      navLinks?.toggleAttribute('data-blog-writer', currentUser?.can_publish_blog === true);
    }
    if (!currentUser) {
      bellBtn.style.display = 'none';
      checkinBtn.style.display = 'none';
      navBtn.classList.remove('is-authed');
      navBtn.removeAttribute('title');
      navBtn.removeAttribute('aria-haspopup');
      navBtn.innerHTML = `<span>${esc(T.signIn)}</span>`;
      navBtn.setAttribute('aria-label', T.signIn);
      return;
    }
    bellBtn.style.display = 'inline-flex';
    refreshBell();
    refreshCheckin();
    payPoll.resume();
    navBtn.classList.add('is-authed');
    const av = currentUser.avatar_url
      ? `<img src="${esc(currentUser.avatar_url)}" alt="">`
      : esc(initials(currentUser));
    navBtn.innerHTML = `<span class="nav-auth-avatar" data-initial="${esc(initials(currentUser))}" aria-hidden="true">${av}</span>`;
    navBtn.title = T.profileTitle;
    navBtn.setAttribute('aria-haspopup', 'dialog');
    navBtn.setAttribute('aria-label', T.profileTitle);
  }

  async function api(path, opts = {}) {
    const res = await fetch(API_BASE + path, { credentials: 'include', ...opts });
    let data = {};
    try { data = await res.json(); } catch {}
    if (!res.ok) {
      const err = new Error(data.message || T.netErr);
      err.code = data.error_code || 'HTTP_ERROR';
      throw err;
    }
    return data;
  }

  function loadStarLockSDK(url) {
    const pro = new URL(url, location.href).pathname === '/sdk/pro.js';
    const name = pro ? 'StarLockPro' : 'StarLock';
    if (window[name]) return Promise.resolve();
    if (sdkLoads.has(name)) return sdkLoads.get(name);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = () => window[name] ? resolve() : reject(new Error(T.captchaFailed));
      script.onerror = () => reject(new Error(T.captchaFailed));
      document.head.appendChild(script);
    }).catch(err => { sdkLoads.delete(name); throw err; });
    sdkLoads.set(name, promise);
    return promise;
  }

  // Support the existing API during the staged deployment. A Pro session always
  // renders in a visible mount, never in the old 0 × 0 invisible placeholder.
  function renderChallenge(cap, slot, callbacks) {
    const sdk = new URL(cap.sdk_url, location.href);
    if (sdk.pathname !== '/sdk/pro.js') return window.StarLock.render(slot, callbacks);
    let widget, closed = false;
    const dialog = document.createElement('dialog');
    dialog.className = 'sdt-verify-dialog';
    dialog.setAttribute('aria-label', isEn ? 'StarLock verification' : '星锁安全验证');
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'sdt-verify-close';
    close.textContent = '×';
    close.setAttribute('aria-label', isEn ? 'Close verification' : '关闭验证');
    const mount = document.createElement('div');
    const status = document.createElement('div');
    status.className = 'sdt-verify-status';
    status.setAttribute('role', 'status');
    dialog.append(close, mount, status);
    document.body.appendChild(dialog);
    function finish(callback, value) {
      if (closed) return;
      closed = true;
      widget?.destroy();
      if (dialog.open) dialog.close();
      dialog.remove();
      callback?.(value);
    }
    const cancel = () => finish(callbacks.onClose);
    close.onclick = cancel;
    dialog.oncancel = e => { e.preventDefault(); cancel(); };
    dialog.onclick = e => { if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) cancel();
    } };
    function execute() {
      if (closed || widget) return;
      try {
        dialog.showModal();
        widget = window.StarLockPro.render(mount, {
          apiBase: sdk.origin,
          siteKey: cap.site_key,
          sessionTicket: cap.session_ticket,
          autoStart: true,
          onSuccess: result => finish(callbacks.onSuccess, result),
          // Recoverable errors (including an incorrect answer) leave the same
          // challenge available. Closing always releases the pending caller.
          onError: err => { status.textContent = err?.message || T.captchaFailed; },
        });
      } catch (err) { finish(callbacks.onError, err); }
    }
    if (callbacks.displayMode === 'inline') execute();
    return { execute, destroy: cancel };
  }

  // 异常流量防护：API 返回 429 CHALLENGE_REQUIRED 时弹出星锁人机验证，通过后自动重试原请求。
  let guardPending = null;
  function solveGuard() {
    return new Promise(async (resolve, reject) => {
      const dlg = document.createElement('dialog');
      dlg.className = 'sdt-guard';
      dlg.innerHTML = `<div class="sdt-guard-box"><b>${isEn ? 'Unusual traffic detected' : '检测到异常访问'}</b>
        <p>${isEn ? 'Your network sent too many requests. Please complete a quick check to continue.' : '你所在网络的请求过于频繁，请完成一次人机验证后继续访问。'}</p>
        <div id="sdt-guard-slot"></div><p class="sdt-guard-msg"></p></div>`;
      document.body.appendChild(dlg);
      try { dlg.showModal(); } catch { dlg.setAttribute('open', ''); }
      const done = (ok, err) => { try { dlg.close(); } catch {} dlg.remove(); ok ? resolve(true) : reject(err || new Error(T.captchaFailed)); };
      try {
        const cap = await api('/v1/guard/session', { method: 'POST' });
        await loadStarLockSDK(cap.sdk_url);
        const w = renderChallenge(cap, '#sdt-guard-slot', {
          siteKey: cap.site_key,
          sessionTicket: cap.session_ticket,
          displayMode: 'invisible',
          onSuccess: async ({ token }) => {
            try {
              await api('/v1/guard/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ starlock_token: token }) });
              done(true);
            } catch (e) { done(false, e); }
          },
          onClose: () => done(false),
          onError: () => done(false),
          onExpire: () => done(false),
        });
        dlg.oncancel = e => { e.preventDefault(); w.destroy(); done(false); };
        w.execute();
      } catch (e) {
        const m = dlg.querySelector('.sdt-guard-msg');
        if (m) m.textContent = e.message || T.netErr;
        setTimeout(() => done(false, e), 2500);
      }
    });
  }
  (function installGuardFetch() {
    if (window.__sdtGuardFetch) return;
    window.__sdtGuardFetch = true;
    const orig = window.fetch.bind(window);
    window.fetch = async function (input, init) {
      const res = await orig(input, init);
      if (res.status !== 429) return res;
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      if (url.indexOf(API_BASE) !== 0 || url.indexOf('/v1/guard/') !== -1) return res;
      let data = null;
      try { data = await res.clone().json(); } catch { return res; }
      if (!data || data.error_code !== 'CHALLENGE_REQUIRED') return res;
      if (!guardPending) guardPending = solveGuard().finally(() => { guardPending = null; });
      const ok = await guardPending.catch(() => false);
      return ok ? orig(input, init) : res;
    };
  })();

  // Global reusable StarDream Toast (shared across all StarDream sites & services, top-layer safe above <dialog>)
  function getToastHost() {
    let host = document.getElementById('sdt-toast-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'sdt-toast-host';
      host.className = 'sdt-toast-host';
      if (typeof host.showPopover === 'function') {
        host.setAttribute('popover', 'manual');
      }
      document.body.appendChild(host);
    }
    const layer = dialog.open ? dialog : document.body;
    if (host.parentElement !== layer) layer.appendChild(host);
    if (typeof host.showPopover === 'function') {
      try { if (!host.matches(':popover-open')) host.showPopover(); } catch {}
    }
    return host;
  }

  function showToast(text, type) {
    const msg = String(text || '').trim();
    if (!msg) return;
    const kind = (type === 'error' || type === 'warning' || type === 'info') ? type : 'success';
    const host = getToastHost();
    const item = document.createElement('div');
    item.className = 'sdt-toast is-' + kind;
    const iconSvg = kind === 'error'
      ? '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="8"/><path d="M12.5 7.5l-5 5m0-5l5 5" stroke-linecap="round"/></svg>'
      : kind === 'warning'
        ? '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 3L2.5 16.5h15L10 3z" stroke-linejoin="round"/><path d="M10 8v4m0 2.5h.01" stroke-linecap="round"/></svg>'
        : kind === 'info'
          ? '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="8"/><path d="M10 9v5m0-8h.01" stroke-linecap="round"/></svg>'
          : '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="8"/><path d="M6.8 10.3l2.2 2.2 4.4-4.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    item.innerHTML = `<span class="sdt-toast-ico">${iconSvg}</span><span class="sdt-toast-text">${esc(msg)}</span><button type="button" class="sdt-toast-x" aria-label="关闭">${accountIcon('close')}</button>`;
    const remove = () => {
      if (!item.parentNode) return;
      item.classList.add('is-leaving');
      setTimeout(() => item.remove(), 180);
    };
    item.querySelector('.sdt-toast-x').addEventListener('click', remove);
    host.appendChild(item);
    while (host.children.length > 4) host.firstElementChild.remove();
    setTimeout(remove, kind === 'error' ? 5600 : 3600);
  }

  window.StarDreamToast = {
    show: showToast,
    success: (m) => showToast(m, 'success'),
    error: (m) => showToast(m, 'error'),
    warning: (m) => showToast(m, 'warning'),
    info: (m) => showToast(m, 'info'),
  };
  window.StarDreamAuth = Object.assign(window.StarDreamAuth || {}, { toast: showToast });

  // 签到成功：从按钮上弹出一枚硬币和金额，只用 transform/opacity。
  function coinBurst(anchor, text) {
    if (!anchor || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = anchor.getBoundingClientRect();
    const fx = document.createElement('div');
    fx.className = 'sdt-coin-fx';
    fx.style.left = (r.left + r.width / 2) + 'px';
    fx.style.top = r.top + 'px';
    fx.innerHTML = starCoin() + '<b>' + esc(text) + '</b>';
    document.body.appendChild(fx);
    setTimeout(() => fx.remove(), 1300);
  }

  // 充值到账轮询：打开收银台后每 5 秒查一次，最多 5 分钟。
  // 截止时间存 localStorage，关掉弹窗、刷新页面后仍会继续，直到到账或超时。
  const payPoll = (() => {
    const KEY = 'sdt_pay_poll_until';
    let timer = null, busy = false, view = null;
    const until = () => { try { return Number(localStorage.getItem(KEY)) || 0; } catch (_) { return 0; } };
    const setUntil = (v) => { try { v ? localStorage.setItem(KEY, String(v)) : localStorage.removeItem(KEY); } catch (_) {} };
    const active = () => until() > Date.now();
    const paint = () => { if (view) view.render(active() && !!timer); };
    function stop() { if (timer) clearInterval(timer); timer = null; setUntil(0); paint(); }
    async function tick() {
      if (!active()) { stop(); return; }
      if (busy || document.hidden) return;
      busy = true;
      try {
        const r = await api('/v1/billing/topup/sync', { method: 'POST' });
        if (r && r.credited_coins > 0) {
          stop();
          if (view) view.credited(r);
          try { refreshBell(); } catch (_) {}
        }
      } catch (_) { /* 网络抖动，下一轮再试 */ }
      finally { busy = false; }
    }
    function run() { if (!timer && active()) { timer = setInterval(tick, 5000); tick(); } paint(); }
    return {
      start() { setUntil(Date.now() + 5 * 60 * 1000); run(); },
      resume: run,
      stop,
      bind(v) { view = v; run(); },
    };
  })();

  function showMsg(el, text, isErr) {
    if (el) {
      el.textContent = '';
      el.className = 'sdt-msg';
    }
    if (text) {
      showToast(text, isErr ? 'error' : 'success');
    }
  }

  // Keep feedback with its control, including in nested sheets and scrolled dialogs.
  function saveStatus(anchor) {
    const existing = anchor.nextElementSibling;
    const el = existing?.classList.contains('sdt-save-status') ? existing : document.createElement('div');
    el.className = 'sdt-save-status';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-atomic', 'true');
    if (el !== existing) anchor.after(el);
    return (state = '', text = '') => {
      el.dataset.state = state;
      el.replaceChildren();
      if (!text) return;
      const icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      if (state === 'success' || state === 'error') icon.innerHTML = accountIcon(state === 'success' ? 'check' : 'close');
      el.append(icon, document.createTextNode(text));
      if (el.isConnected && (state === 'error' || state === 'success')) el.scrollIntoView({ block: 'nearest' });
    };
  }

  const unconfirmed = isEn ? 'Changes could not be confirmed. Please try again.' : '未能确认保存结果，请重试。';
  function savedUser(result, userId) {
    if (!result?.user || result.user.id !== userId) throw new Error(unconfirmed);
    return result.user;
  }

  async function runSave(button, controls, status, save, busyText = T.saving) {
    if (button.disabled) return;
    const restore = [button, ...controls].filter(Boolean).map(el => [el, el.disabled]);
    const label = button.textContent;
    const canLabel = button.tagName === 'BUTTON';
    restore.forEach(([el]) => { el.disabled = true; });
    button.setAttribute('aria-busy', 'true');
    if (canLabel) button.textContent = busyText;
    status(canLabel ? 'busy' : 'pending', busyText);
    try {
      const message = await save();
      if (message) status('success', message);
    } catch (err) {
      const reason = err instanceof TypeError ? T.netErr : err.message || T.netErr;
      status('error', (isEn ? 'Save failed. ' : '保存失败，') + reason);
    } finally {
      button.removeAttribute('aria-busy');
      if (canLabel) button.textContent = label;
      restore.forEach(([el, disabled]) => { el.disabled = disabled; });
    }
  }

  // Shared StarLock-protected email code sender (used by both login code & forgot-password reset code)
  async function runStarLockAndSend({ email, endpoint, sendBtn, msgEl, successText, onFocusCode }) {
    showMsg(msgEl, '', false);
    sendBtn.disabled = true;
    sendBtn.textContent = T.sending;
    const syncBtn = () => {
      if (!document.body.contains(sendBtn)) return;
      if (cooldownLeft > 0) {
        sendBtn.disabled = true;
        sendBtn.textContent = T.resendIn(cooldownLeft);
      } else {
        sendBtn.disabled = false;
        sendBtn.textContent = T.sendCode;
      }
    };
    try {
      const cap = await api('/v1/auth/captcha/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      await loadStarLockSDK(cap.sdk_url);
      if (starlockWidget && typeof starlockWidget.destroy === 'function') {
        try { starlockWidget.destroy(); } catch {}
      }
      await new Promise((resolve, reject) => {
        let settled = false;
        const finish = fn => v => { if (!settled) { settled = true; fn(v); } };
        starlockWidget = renderChallenge(cap, '#sdt-starlock-slot', {
          siteKey: cap.site_key,
          sessionTicket: cap.session_ticket,
          displayMode: 'invisible',
          onSuccess: finish(async ({ token }) => {
            try {
              const res = await api(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  email,
                  challenge_nonce: cap.challenge_nonce,
                  starlock_token: token,
                  lang: isEn ? 'en' : 'zh-CN',
                }),
              });
              cooldownLeft = res.cooldown_seconds || 60;
              clearInterval(cooldownTimer);
              cooldownTimer = setInterval(() => {
                cooldownLeft = Math.max(0, cooldownLeft - 1);
                if (cooldownLeft === 0) clearInterval(cooldownTimer);
                syncBtn();
              }, 1000);
              syncBtn();
              showMsg(msgEl, successText, false);
              if (onFocusCode) onFocusCode();
              resolve();
            } catch (e) { reject(e); }
          }),
          onClose: finish(() => reject(new Error(T.captchaFailed))),
          onError: finish(() => reject(new Error(T.captchaFailed))),
          onExpire: finish(() => reject(new Error(T.captchaFailed))),
        });
        starlockWidget.execute();
      });
    } catch (err) {
      showMsg(msgEl, err.message || T.netErr, true);
      syncBtn();
    }
  }

  // Small, decorative account icons share one stroke and inherit the surrounding text color.
  const iconPaths = {
    star: '<path d="M12 2c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10C9 11 11 9 12 2Z" fill="currentColor"/>',
    share: '<path d="M12 15V3m-5 5 5-5 5 5M5 11H4a1 1 0 0 0-1 1v6a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-6a1 1 0 0 0-1-1h-1"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v2a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2"/>',
    edit: '<path d="m15 5 4 4M4 20l4.7-1 11-11a2.8 2.8 0 0 0-4-4l-11 11Z"/><path d="M13 20h7"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    lock: '<rect x="4.5" y="10" width="15" height="11" rx="3" fill="currentColor" fill-opacity=".09"/><path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 15v2"/><circle cx="12" cy="14.5" r="1.2" fill="currentColor" stroke="none"/>',
    shuffle: '<path d="M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 4.5-3M14.5 9C16 7 17 6 19 6h2m-3-3 3 3-3 3"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4a1 1 0 0 0-1-1H6a3 3 0 0 0-3 3v8a1 1 0 0 0 1 1h1"/>',
    link: '<path d="m10 13 4-4m-4.5-1.5L13 4a5 5 0 0 1 7 7l-3.5 3.5m-9-5L4 13a5 5 0 0 0 7 7l3.5-3.5"/>',
    visits: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    join: '<circle cx="9" cy="8" r="4"/><path d="M2 20a7 6 0 0 1 14 0m0-9h6m-3-3v6"/>',
    check: '<path d="m4.5 12 5 5 10-10"/>',
    sync: '<path d="M20 10a8 8 0 0 0-14-3l-2 3m0-5v5h5m-5 4a8 8 0 0 0 14 3l2-3m0 5v-5h-5"/>',
    debit: '<path d="M6 18 18 6M7 6h11v11"/>',
    credit: '<path d="M18 6 6 18m0-11v11h11"/>',
    external: '<path d="M5 19 19 5M7 5h12v12"/>',
  };
  function accountIcon(name) {
    return `<svg class="sdt-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name]}</svg>`;
  }

  // Small enough for the account rail, with a larger version on the wallet card.
  // Local paint IDs keep simultaneous coins (including check-in rewards) independent.
  let coinSequence = 0;
  function starCoin() {
    const id = 'sdt-gold-' + (++coinSequence);
    const star = 'M32 13Q33.8 13 35 15.9L38.4 23Q39 24.3 40.7 24.6L48.1 25.8Q53 26.7 49.5 30.5L44 36Q43 37 43.3 38.7L44.4 46Q45 50.6 40.6 48.5L33.6 45Q32 44.2 30.4 45L23.4 48.5Q19 50.6 19.6 46L20.7 38.7Q21 37 20 36L14.5 30.5Q11 26.7 15.9 25.8L23.3 24.6Q25 24.3 25.6 23L29 15.9Q30.2 13 32 13Z';
    return `<span class="sdt-coin-stage" aria-hidden="true">
      <svg class="sdt-coin-svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="${id}-rim" x2=".68" y2="1">
            <stop stop-color="#fffad5"/><stop offset=".27" stop-color="#ffdc67"/><stop offset=".5" stop-color="#e98b1c"/><stop offset=".78" stop-color="#ffdd62"/><stop offset="1" stop-color="#f8a323"/>
          </linearGradient>
          <radialGradient id="${id}-face" cx=".35" cy=".2" r=".83">
            <stop stop-color="#8684ff"/><stop offset=".58" stop-color="#5144ba"/><stop offset="1" stop-color="#282060"/>
          </radialGradient>
          <linearGradient id="${id}-gold" x2=".35" y2="1">
            <stop stop-color="#fffece"/><stop offset=".55" stop-color="#ffde61"/><stop offset="1" stop-color="#ffac29"/>
          </linearGradient>
        </defs>
        <circle cx="32" cy="33" r="30" fill="#b76314"/>
        <circle cx="32" cy="30.5" r="29.5" fill="url(#${id}-rim)" stroke="#ffdf87"/>
        <circle cx="32" cy="30.5" r="24.8" fill="url(#${id}-face)" stroke="#b86926" stroke-width="1.5"/>
        <path d="M12 17A24 24 0 0 1 43 9M46 51A25 25 0 0 1 19 52" stroke="#fff9cd" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>
        <path d="${star}" transform="translate(0 1.8)" fill="#bd5c14" stroke="#693629" stroke-width="1.5"/>
        <path d="${star}" fill="url(#${id}-gold)" stroke="#fff0a8" stroke-width="1.5"/>
        <path d="M31.8 16 33 31 16 28l9.1-1.6q2-.3 2.8-2.6Z" fill="#fff" opacity=".45"/>
        <path d="M26 28.5 21.6 33 26 37.5 M34 26.7 30 39.3 M38 28.5 42.4 33 38 37.5"
              stroke="#332260" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
      </svg>
      <span class="sdt-coin-sheen"></span>
      <svg class="sdt-coin-glint" viewBox="0 0 16 16" fill="#fffce9"><path d="M8 0C9 6 10 7 16 8 10 9 9 10 8 16 7 10 6 9 0 8 6 7 7 6 8 0Z"/></svg>
    </span>`;
  }

  function renderLoginProviders() {
    const form = dialog.querySelector('#sdt-login-form');
    if (!form || form.querySelector('.sdt-oauth-grid')) return;
    const providers = ['github', 'google'].filter(id => oauthProviders[id]);
    if (!providers.length) return;
    const last = loginHint(LAST_LOGIN);
    const grid = document.createElement('div');
    grid.className = 'sdt-oauth-grid';
    for (const id of providers) {
      const button = document.createElement('a');
      button.className = 'sdt-oauth-btn';
      button.href = oauthStartURL(id);
      const github = id === 'github';
      button.innerHTML = `${github ? GITHUB_SVG : GOOGLE_SVG}<span>${esc(github ? T.oauthGitHub : T.oauthGoogle)}</span>${id === last ? lastLoginBadge() : ''}`;
      // The terms guard runs in capture phase before this listener.
      button.addEventListener('click', e => {
        if (!e.defaultPrevented) writeSiteCookie(PENDING_LOGIN, id, 10 * 60);
      });
      grid.append(button);
    }
    const separator = document.createElement('div');
    separator.className = 'sdt-oauth-sep';
    separator.textContent = T.oauthSep;
    if (providers.includes(last)) {
      form.prepend(grid, form.querySelector('.sdt-agree'), separator);
    } else {
      form.append(separator, grid);
    }
  }

  function openLoginModal(mode, prefillEmail = '') {
    if (mode === 'reset') { openResetPasswordModal(prefillEmail); return; }
    const last = loginHint(LAST_LOGIN);
    const isPwd = (mode || last) === 'password';
    dialog.innerHTML = `
      <div class="sdt-modal-head">
        <h3 class="sdt-modal-title" id="sdt-dialog-title">${esc(T.loginTitle)}</h3>
        <button type="button" class="sdt-modal-close" aria-label="${isEn ? 'Close' : '关闭'}">${accountIcon('close')}</button>
      </div>
      <form class="sdt-modal-body" id="sdt-login-form" novalidate>
        <div class="sdt-tabs" role="tablist">
          <button type="button" class="sdt-tab ${!isPwd ? 'is-active' : ''}" data-tab="code">${esc(T.tabCode)}${last === 'code' ? lastLoginBadge() : ''}</button>
          <button type="button" class="sdt-tab ${isPwd ? 'is-active' : ''}" data-tab="password">${esc(T.tabPassword)}${last === 'password' ? lastLoginBadge() : ''}</button>
        </div>
        <p class="sdt-modal-sub">${esc(isPwd ? T.loginSubPwd : T.loginSubCode)}</p>
        ${isPwd ? `
          <div class="sdt-field">
            <label for="sdt-ident">${esc(T.identLabel)}</label>
            <input id="sdt-ident" class="sdt-input" type="text" autocomplete="username" value="${esc(prefillEmail)}" placeholder="${esc(T.identPlaceholder)}" required>
          </div>
          <div class="sdt-field">
            <label for="sdt-pwd">
              <span>${esc(T.pwdLabel)}</span>
              <button type="button" class="sdt-text-btn" id="sdt-forgot-btn">${esc(T.forgotPwd)}</button>
            </label>
            <input id="sdt-pwd" class="sdt-input" type="password" autocomplete="current-password" placeholder="${esc(T.pwdPlaceholder)}" required>
          </div>
        ` : `
          <div class="sdt-field">
            <label for="sdt-email">${esc(T.emailLabel)}</label>
            <input id="sdt-email" class="sdt-input" type="email" autocomplete="email" value="${esc(prefillEmail)}" placeholder="${esc(T.emailPlaceholder)}" required>
          </div>
          <div class="sdt-field">
            <label for="sdt-code">${esc(T.codeLabel)}</label>
            <div class="sdt-row">
              <input id="sdt-code" class="sdt-input" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="${esc(T.codePlaceholder)}">
              <button type="button" class="sdt-btn" id="sdt-send-btn">${esc(T.sendCode)}</button>
            </div>
          </div>
          <div class="sdt-field">
            <label for="sdt-invite">${esc(T.inviteLabel)}</label>
            <input id="sdt-invite" class="sdt-input" type="text" maxlength="32" autocomplete="off" value="${esc(currentRef())}" placeholder="${esc(T.invitePlaceholder)}">
          </div>
        `}
        <label class="sdt-agree">
          <input id="sdt-agree" type="checkbox" ${termsAgreed() ? 'checked' : ''}>
          <span>${isEn ? 'I have read and agree to the <a href="'+TERMS_URL+'" target="_blank" rel="noopener">StarDream Terms &amp; Privacy</a>' : '我已阅读并同意<a href="'+TERMS_URL+'" target="_blank" rel="noopener">《星梦用户条款与隐私说明》</a>'}</span>
        </label>
        <div class="sdt-msg" id="sdt-login-msg" role="status"></div>
        <button type="submit" class="sdt-btn sdt-btn-primary" id="sdt-login-submit">${esc(isPwd ? T.submitPwdLogin : T.submitLogin)}</button>
        ${!isPwd ? `<div class="sdt-link-row"><span></span><button type="button" class="sdt-text-btn" id="sdt-forgot-btn">${esc(T.forgotPwd)}</button></div>` : ''}
      </form>`;

    dialog.querySelector('.sdt-modal-close').addEventListener('click', () => dialog.close());
    renderLoginProviders();
    bindTermsGuard();
    dialog.querySelectorAll('.sdt-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const cur = (dialog.querySelector('#sdt-email') || dialog.querySelector('#sdt-ident'))?.value?.trim() || '';
        openLoginModal(tab.dataset.tab, cur);
      });
    });

    const msgEl = dialog.querySelector('#sdt-login-msg');
    const submitBtn = dialog.querySelector('#sdt-login-submit');
    const forgotBtn = dialog.querySelector('#sdt-forgot-btn');
    if (forgotBtn) {
      forgotBtn.addEventListener('click', () => {
        const cur = (dialog.querySelector('#sdt-email') || dialog.querySelector('#sdt-ident'))?.value?.trim() || '';
        openResetPasswordModal(cur.includes('@') && !cur.startsWith('@') ? cur : '');
      });
    }

    if (!isPwd) {
      const emailInput = dialog.querySelector('#sdt-email');
      const codeInput = dialog.querySelector('#sdt-code');
      const sendBtn = dialog.querySelector('#sdt-send-btn');
      if (cooldownLeft > 0) { sendBtn.disabled = true; sendBtn.textContent = T.resendIn(cooldownLeft); }
      sendBtn.addEventListener('click', () => {
        const email = emailInput.value.trim();
        if (!email) { emailInput.focus(); return; }
        runStarLockAndSend({
          email,
          endpoint: '/v1/auth/email/send-code',
          sendBtn,
          msgEl,
          successText: T.codeSent,
          onFocusCode: () => codeInput.focus(),
        });
      });

      dialog.querySelector('#sdt-login-form').addEventListener('submit', async e => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const code = codeInput.value.trim();
        const invite = dialog.querySelector('#sdt-invite')?.value?.trim() || '';
        if (!email || !code) return;
        showMsg(msgEl, '', false);
        submitBtn.disabled = true;
        submitBtn.textContent = T.submitting;
        try {
          const res = await api('/v1/auth/email/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, code, invite_code: invite }),
          });
          finishLogin(res, 'code');
        } catch (err) {
          showMsg(msgEl, err.message || T.netErr, true);
          submitBtn.disabled = false;
          submitBtn.textContent = T.submitLogin;
        }
      });
      if (!dialog.open) dialog.showModal();
      const recentProvider = !mode && dialog.querySelector('.sdt-oauth-btn .sdt-last-login');
      if (recentProvider) recentProvider.parentElement.focus({ preventScroll: true });
      else emailInput.focus();
    } else {
      const identInput = dialog.querySelector('#sdt-ident');
      const pwdInput = dialog.querySelector('#sdt-pwd');
      dialog.querySelector('#sdt-login-form').addEventListener('submit', async e => {
        e.preventDefault();
        const identifier = identInput.value.trim();
        const password = pwdInput.value;
        if (!identifier || !password) return;
        showMsg(msgEl, '', false);
        submitBtn.disabled = true;
        submitBtn.textContent = T.submitting;
        try {
          const res = await api('/v1/auth/password/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ identifier, password }),
          });
          finishLogin(res, 'password');
        } catch (err) {
          showMsg(msgEl, err.message || T.netErr, true);
          submitBtn.disabled = false;
          submitBtn.textContent = T.submitPwdLogin;
        }
      });
      if (!dialog.open) dialog.showModal();
      identInput.focus();
    }
  }

  function openResetPasswordModal(prefillEmail = '') {
    dialog.innerHTML = `
      <div class="sdt-modal-head">
        <h3 class="sdt-modal-title" id="sdt-dialog-title">${esc(T.resetTitle)}</h3>
        <button type="button" class="sdt-modal-close" aria-label="${isEn ? 'Close' : '关闭'}">${accountIcon('close')}</button>
      </div>
      <form class="sdt-modal-body" id="sdt-reset-form" novalidate>
        <p class="sdt-modal-sub">${esc(T.resetSub)}</p>
        <div class="sdt-field">
          <label for="sdt-reset-email">${esc(T.emailLabel)}</label>
          <input id="sdt-reset-email" class="sdt-input" type="email" autocomplete="email" value="${esc(prefillEmail)}" placeholder="${esc(T.emailPlaceholder)}" required>
        </div>
        <div class="sdt-field">
          <label for="sdt-reset-code">${esc(T.codeLabel)}</label>
          <div class="sdt-row">
            <input id="sdt-reset-code" class="sdt-input" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="${esc(T.codePlaceholder)}">
            <button type="button" class="sdt-btn" id="sdt-reset-send-btn">${esc(T.sendCode)}</button>
          </div>
        </div>
        <div class="sdt-field">
          <label for="sdt-reset-pwd">${esc(T.newPwdLabel)}</label>
          <input id="sdt-reset-pwd" class="sdt-input" type="password" autocomplete="new-password" minlength="8" maxlength="128" placeholder="${esc(T.newPwdPlaceholder)}" required>
        </div>
        <div class="sdt-msg" id="sdt-reset-msg" role="status"></div>
        <button type="submit" class="sdt-btn sdt-btn-primary" id="sdt-reset-submit">${esc(T.submitReset)}</button>
        <div class="sdt-link-row">
          <button type="button" class="sdt-text-btn" id="sdt-back-login">${esc(T.backToLogin)}</button>
        </div>
      </form>`;

    const emailInput = dialog.querySelector('#sdt-reset-email');
    const codeInput = dialog.querySelector('#sdt-reset-code');
    const pwdInput = dialog.querySelector('#sdt-reset-pwd');
    const sendBtn = dialog.querySelector('#sdt-reset-send-btn');
    const submitBtn = dialog.querySelector('#sdt-reset-submit');
    const msgEl = dialog.querySelector('#sdt-reset-msg');

    dialog.querySelector('.sdt-modal-close').addEventListener('click', () => dialog.close());
    dialog.querySelector('#sdt-back-login').addEventListener('click', () => openLoginModal('password', emailInput.value.trim()));
    if (cooldownLeft > 0) { sendBtn.disabled = true; sendBtn.textContent = T.resendIn(cooldownLeft); }

    sendBtn.addEventListener('click', () => {
      const email = emailInput.value.trim();
      if (!email) { emailInput.focus(); return; }
      runStarLockAndSend({
        email,
        endpoint: '/v1/auth/password/reset/send-code',
        sendBtn,
        msgEl,
        successText: T.resetCodeSent,
        onFocusCode: () => codeInput.focus(),
      });
    });

    dialog.querySelector('#sdt-reset-form').addEventListener('submit', async e => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const code = codeInput.value.trim();
      const new_password = pwdInput.value;
      if (!email || !code || !new_password) return;
      showMsg(msgEl, '', false);
      submitBtn.disabled = true;
      submitBtn.textContent = T.submitting;
      try {
        const res = await api('/v1/auth/password/reset/confirm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, code, new_password }),
        });
        finishLogin(res);
      } catch (err) {
        showMsg(msgEl, err.message || T.netErr, true);
        submitBtn.disabled = false;
        submitBtn.textContent = T.submitReset;
      }
    });

    if (!dialog.open) dialog.showModal();
    emailInput.focus();
  }

  const VALID_PROFILE_TABS = new Set(['profile', 'points', 'inbox', 'security', 'promo', 'prefs']);
  const VALID_POINTS_SUBTABS = new Set(['topup', 'vip', 'cdk', 'tx']);

  function finishLogin(result, method) {
    if (method && result.user) rememberLogin(method);
    currentUser = result.user;
    renderNav();
    if (parseModalHash()?.tab === 'avatar') openLinkedModal();
    else if (result.is_new_user) openProfileModal();
    else dialog.close();
  }

  function parseModalHash() {
    const h = String(window.location.hash || '');
    const avatar = h.toLowerCase().match(/^#sdt=avatar(?::(svg|png|gallery))?(?::([a-z-]+))?$/);
    if (avatar) {
      const sub = avatar[1] || 'svg';
      const style = sub === 'gallery' && DICEBEAR_STYLES.find(item => item.id === avatar[2]);
      if (avatar[2] && !style) return null;
      return { tab: 'avatar', sub, style: style?.id };
    }
    const m = h.match(/^#sdt=([a-z]+)(?::([a-z]+))?$/i);
    if (!m) return null;
    const tab = m[1].toLowerCase();
    const sub = (m[2] || '').toLowerCase();
    if (!VALID_PROFILE_TABS.has(tab)) return null;
    return { tab, sub: VALID_POINTS_SUBTABS.has(sub) ? sub : '' };
  }

  function modalHash(tab, sub, style) {
    if (tab === 'avatar') return '#sdt=avatar:' + sub + (style ? ':' + style : '');
    return '#sdt=' + tab + (tab === 'points' && sub ? ':' + sub : '');
  }

  function syncModalHash(tab, sub, style) {
    try {
      const tag = modalHash(tab, sub, style);
      if (window.location.hash !== tag) {
        history.replaceState(history.state, '', window.location.pathname + window.location.search + tag);
      }
    } catch {}
  }

  function clearModalHash() {
    try {
      if (parseModalHash()) {
        history.replaceState(history.state, '', window.location.pathname + window.location.search);
      }
    } catch {}
  }

  // Build one PNG on demand. The displayed image is the same blob that is copied or saved.
  function openShareCard(user) {
    const panel = document.createElement('dialog');
    panel.className = 'sdt-auth-dialog sdt-share';
    panel.setAttribute('aria-labelledby', 'sdt-share-title');
    const title = isEn ? 'Share profile card' : '分享名片';
    const copyLabel = isEn ? 'Copy image' : '复制图片';
    const saveLabel = isEn ? 'Save image' : '保存图片';
    panel.innerHTML = `
      <div class="sdt-modal-head">
        <h3 class="sdt-modal-title" id="sdt-share-title">${title}</h3>
        <button type="button" class="sdt-modal-close" aria-label="${isEn ? 'Close' : '关闭'}">${accountIcon('close')}</button>
      </div>
      <div class="sdt-share-preview" aria-busy="true"></div>
      <div class="sdt-share-actions">
        <div role="status" aria-live="polite">${isEn ? 'Preparing your card…' : '正在生成名片…'}</div>
        <button type="button" class="sdt-btn sdt-btn-primary" data-card-copy title="${copyLabel}" aria-label="${copyLabel}" disabled>${accountIcon('copy')}</button>
        <button type="button" class="sdt-btn" data-card-save title="${saveLabel}" aria-label="${saveLabel}" disabled>${accountIcon('download')}</button>
      </div>`;
    const preview = panel.querySelector('.sdt-share-preview');
    const status = panel.querySelector('[role=status]');
    const copy = panel.querySelector('[data-card-copy]');
    const save = panel.querySelector('[data-card-save]');
    const controller = new AbortController();
    let png, imageUrl;
    panel.querySelector('.sdt-modal-close').onclick = () => panel.close();
    panel.onclick = e => { if (e.target === panel) panel.close(); };
    panel.onclose = () => {
      controller.abort();
      if (imageUrl) URL.revokeObjectURL(imageUrl);
      panel.remove();
    };
    document.body.appendChild(panel);
    panel.showModal();

    copy.onclick = async () => {
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
        if (!panel.open) return;
        status.textContent = isEn ? 'Image copied' : '图片已复制';
        copy.innerHTML = accountIcon('check');
        setTimeout(() => { copy.innerHTML = accountIcon('copy'); }, 1800);
      } catch {
        status.textContent = isEn ? 'Copy unavailable. Save the image instead.' : '无法复制，请保存图片或长按预览图';
      }
    };
    save.onclick = () => {
      const a = document.createElement('a');
      a.href = imageUrl;
      a.download = 'StarDream-' + user.id + '.png';
      panel.appendChild(a);
      a.click();
      a.remove();
    };
    async function render() {
      try {
        const [card, avatar] = await Promise.all([
          api('/v1/me/share-card', { signal: controller.signal }),
          cardAvatar(user.avatar_url),
        ]);
        if (!panel.open) return;
        if (card.id !== user.id || !Number.isSafeInteger(card.ordinal) || card.ordinal < 1) throw Error();
        const canvas = paintShareCard(user, card, avatar);
        png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
        if (!panel.open) return;
        if (!png) throw Error();
        imageUrl = URL.createObjectURL(png);
        const image = new Image();
        image.alt = (isEn ? 'StarDream member ' : '星梦启航第 ') + card.ordinal +
          (isEn ? ' · ' : ' 位用户 · ') + (user.nickname || user.handle) + ' · UID ' + user.id + ' ' + (user.signature || '');
        image.src = imageUrl;
        await image.decode();
        if (!panel.open) return;
        const face = document.createElement('div');
        face.className = 'sdt-share-face';
        face.appendChild(image);
        preview.replaceChildren(face);
        bindShareTilt(preview, face, controller.signal);
        status.textContent = user.avatar_url && !avatar
          ? (isEn ? 'Using initials. Avatar unavailable.' : '头像暂时不可用，已用名字首字代替')
          : (isEn ? 'StarDream member #' + card.ordinal : '星梦启航第 ' + card.ordinal + ' 位用户');
        copy.disabled = save.disabled = false;
      } catch {
        if (!panel.open) return;
        if (imageUrl) URL.revokeObjectURL(imageUrl);
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'sdt-btn';
        retry.textContent = isEn ? 'Try again' : '重新生成';
        retry.onclick = () => {
          preview.replaceChildren();
          status.textContent = isEn ? 'Preparing…' : '正在生成名片…';
          preview.setAttribute('aria-busy', 'true');
          render();
        };
        preview.replaceChildren(retry);
        status.textContent = isEn ? 'Could not load your profile.' : '暂时无法读取名片信息';
      } finally {
        preview.setAttribute('aria-busy', 'false');
      }
    }
    render();
  }

  // Keep the hit area still while the image, diffraction band and specular spot move.
  function bindShareTilt(preview, face, signal) {
    const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0, x, y;
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      face.removeAttribute('data-tilt');
      face.removeAttribute('style');
    }
    function update() {
      frame = 0;
      const rect = preview.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, 2 * (x - rect.left) / rect.width - 1));
      const dy = Math.max(-1, Math.min(1, 2 * (y - rect.top) / rect.height - 1));
      face.dataset.tilt = '';
      face.style.setProperty('--rx', -dy * 7 + 'deg');
      face.style.setProperty('--ry', dx * 8 + 'deg');
      face.style.setProperty('--shine-x', dx * 24 + '%');
      face.style.setProperty('--shine-y', dy * 21 + '%');
      face.style.setProperty('--foil-x', -dx * 14 + '%');
      face.style.setProperty('--foil-y', -dy * 10 + '%');
    }
    const options = { signal, passive: true };
    preview.addEventListener('pointermove', e => {
      if (!motion.matches || e.pointerType === 'touch') return;
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    }, options);
    preview.addEventListener('pointerleave', reset, options);
    preview.addEventListener('pointercancel', reset, options);
    motion.addEventListener('change', reset, options);
    window.addEventListener('blur', reset, options);
    signal.addEventListener('abort', reset, { once: true });
  }

  function cardAvatar(url) {
    if (!url) return Promise.resolve(null);
    return new Promise(resolve => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
      const timeout = setTimeout(() => finish(null), 6500);
      function finish(result) {
        clearTimeout(timeout);
        img.onload = img.onerror = null;
        resolve(result);
      }
      img.onload = () => {
        if (!img.naturalWidth || !img.naturalHeight) return finish(null);
        // Freeze animated SVG/GIF avatars before sampling and drawing them.
        const buf = document.createElement('canvas');
        buf.width = buf.height = 384;
        const side = Math.min(img.naturalWidth, img.naturalHeight);
        try {
          buf.getContext('2d').drawImage(img, (img.naturalWidth-side)/2, (img.naturalHeight-side)/2, side, side, 0, 0, 384, 384);
          buf.getContext('2d').getImageData(0, 0, 1, 1);
          finish(buf);
        } catch { finish(null); }
      };
      img.onerror = () => finish(null);
      img.src = url;
    });
  }

  function cardHue(avatar) {
    if (!avatar) return 236;
    const sample = document.createElement('canvas');
    sample.width = sample.height = 32;
    const pen = sample.getContext('2d');
    pen.drawImage(avatar, 0, 0, 32, 32);
    const pixels = pen.getImageData(0, 0, 32, 32).data;
    const votes = new Float32Array(24);
    // Vote by hue rather than average RGB: complementary colors would turn gray.
    for (let i = 0; i < pixels.length; i += 4) {
      const [r,g,b,a] = pixels.subarray(i, i + 4);
      const max = Math.max(r,g,b), span = max - Math.min(r,g,b);
      if (a < 130 || span < 22 || max < 48) continue;
      const phase = max === r ? (g-b)/span : max === g ? (b-r)/span + 2 : (r-g)/span + 4;
      votes[(Math.round(phase * 4) + 24) % 24] += span;
    }
    const peak = Math.max(...votes);
    return peak ? votes.indexOf(peak) * 15 : 236;
  }

  function paintShareCard(user, card, avatar) {
    const hue = cardHue(avatar);
    const accent = hue + (hue < 65 ? -46 : 42);
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    ctx.scale(2,2);
    const face = getComputedStyle(dialog).fontFamily;
    const mono = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';
    const pale = 'hsl(' + hue + ' 96% 86%)';
    const color = (h, s, l, a=1) => 'hsla(' + h + ',' + s + '%,' + l + '%,' + a + ')';
    const font = (size, weight=500, family=face) => { ctx.font = weight + ' ' + size + 'px ' + family; };
    const text = (value, x, y, fill='#fff', align='left') => {
      ctx.textAlign = align;
      ctx.fillStyle = fill;
      ctx.fillText(value, x, y);
    };
    const circle = (x,y,r,fill) => {
      ctx.beginPath();
      ctx.arc(x,y,r,0,Math.PI*2);
      ctx.fillStyle = fill;
      ctx.fill();
    };
    const glow = (x,y,r,h,opacity) => {
      const gradient = ctx.createRadialGradient(x,y,0,x,y,r);
      gradient.addColorStop(0,color(h,85,60,opacity));
      gradient.addColorStop(1,color(h,80,46,0));
      ctx.fillStyle = gradient;
      ctx.fillRect(0,0,600,360);
    };
    const sparkle = (x,y,r,fill) => {
      ctx.beginPath();
      ctx.moveTo(x,y-r);
      ctx.quadraticCurveTo(x+1,y-1,x+r,y);
      ctx.quadraticCurveTo(x+1,y+1,x,y+r);
      ctx.quadraticCurveTo(x-1,y+1,x-r,y);
      ctx.quadraticCurveTo(x-1,y-1,x,y-r);
      ctx.fillStyle = fill;
      ctx.fill();
    };

    // A dusk sky with two broad washes of color and a tilted orbital track.
    const sky = ctx.createLinearGradient(0,0,600,360);
    sky.addColorStop(0,color(hue,54,20));
    sky.addColorStop(.55,color(hue,43,10));
    sky.addColorStop(1,color(accent,64,20));
    ctx.fillStyle = sky;
    ctx.fillRect(0,0,600,360);
    glow(84,-48,336,hue,.46);
    glow(495,120,225,hue,.29);
    glow(610,250,225,accent,.52);
    glow(40,400,235,accent,.22);
    for (let i=1; i<124; i++) {
      const x = (i * 127.73) % 600, y = (i * i * 21.53) % 360;
      circle(x, y, i%8 ? .55 : .97, color(hue,65,90,i%5 ? .25 : .54));
    }
    ctx.strokeStyle = '#ffffff26';
    ctx.lineWidth = .8;
    for (const delta of [0,8]) {
      ctx.beginPath();
      ctx.ellipse(502,167,185+delta,70+delta,-.48,0,Math.PI*2);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff10';
    }
    sparkle(362,185,6,pale);
    sparkle(553,82,8,'white');
    sparkle(540,76,3,pale);
    sparkle(507,209,4,pale);

    // Rounded star with the brand's code glyph.
    ctx.save();
    ctx.translate(50,44);
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    ctx.strokeStyle = ctx.fillStyle = '#fff';
    ctx.beginPath();
    for (let i=0; i<10; i++) {
      const angle = i*Math.PI/5 - Math.PI/2, r = i%2 ? 9.3 : 15;
      ctx.lineTo(Math.cos(angle)*r, Math.sin(angle)*r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = color(hue,64,43);
    ctx.lineWidth = 1.45;
    ctx.stroke(new Path2D('M-4 -1 -7 1.5 -4 4 M1 -2 -1 5 M4 -1 7 1.5 4 4'));
    ctx.restore();
    font(18,650);
    text(isEn ? 'StarDream' : '星梦启航',76,50);
    const joined = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date(card.joined_at)).replaceAll('-','.');
    font(12,500,mono);
    text('JOINED   ' + joined,562,48,'#ffffffbd','right');

    // Identity. Preserve whole grapheme clusters when shortening long names.
    const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : null;
    const letters = s => segmenter ? Array.from(segmenter.segment(s), part => part.segment) : Array.from(s);
    const fit = (s,width) => {
      if (ctx.measureText(s).width <= width) return s;
      const parts = letters(s);
      while (parts.length && ctx.measureText(parts.join('') + '…').width > width) parts.pop();
      return parts.join('') + '…';
    };
    const wrap = (s, width) => {
      const lines = [''];
      for (const part of letters(s)) {
        if (ctx.measureText(lines.at(-1) + part).width > width) lines.push(part);
        else lines[lines.length-1] += part;
      }
      return lines;
    };
    const signature = (user.signature || '').trim().replace(/\s+/g,' ');
    const name = user.nickname || user.handle || 'StarDream';
    ctx.save();
    if (!signature) ctx.translate(0,34);
    circle(86,148,51,'#ffffff21');
    circle(86,148,48,'#ffffffe8');
    circle(86,148,46,color(hue,54,34));
    if (avatar) {
      ctx.save();
      ctx.clip();
      ctx.drawImage(avatar,40,102,92,92);
      ctx.restore();
    } else {
      font(36,650);
      text(letters(name)[0],86,161,'white','center');
    }
    let size = 30;
    font(size,700);
    while (size > 22 && ctx.measureText(name).width > 200) font(--size,700);
    let names = wrap(name,200);
    while (size > 15 && names.length > 2) {
      font(--size,700);
      names = wrap(name,200);
    }
    if (names.length > 2) names[1] = fit(names.slice(1).join(''),200);
    const offset = names.length > 1 ? (size + 5) / 2 : 0;
    text(names[0],155,145-offset);
    if (offset) text(names[1],155,145+offset);
    const handle = '@' + user.handle;
    font(15,450);
    if (ctx.measureText(handle).width > 200) font(12,450);
    text(fit(handle,200),156,174+offset,'#ffffffc7');
    const number = String(card.ordinal).padStart(4,'0');
    const foil = ctx.createLinearGradient(410,105,502,190);
    foil.addColorStop(0,'#fff');
    foil.addColorStop(.54,pale);
    foil.addColorStop(1,color(accent,94,80));
    font(Math.min(58,Math.floor(285/number.length)),700,mono);
    const length = ctx.measureText(number).width;
    text(number,476,160,foil,'center');
    font(23,600,mono);
    text('#',473-length/2,158,pale,'right');
    font(13,550);
    text(isEn ? 'MEMBER NO.' : '注册序号',465,189,'#ffffffd9','center');
    ctx.restore();

    if (signature) {
      let lines;
      for (let px=19; px>=12; px--) {
        font(px,400);
        lines = wrap(signature,518);
        if (lines.length <= (px > 16 ? 2 : 3)) break;
      }
      if (lines.length > 3) lines[2] = fit(lines.slice(2).join(''),518);
      const count = Math.min(3,lines.length);
      lines.slice(0,count).forEach((line,i) => text(line,39,255+(i-(count-1)/2)*23,'#fffffff0'));
    }
    ctx.fillStyle = '#ffffff30';
    ctx.fillRect(38,300,524,.7);
    font(13,550,mono);
    text('UID  ' + user.id,39,334,'#ffffffd9');
    font(14,500);
    text('stardreamfly.com',561,334,'#ffffffcf','right');
    return canvas;
  }

  async function prepareAvatarPayload(file) {
    const MAX_RAW = 20 * 1024 * 1024;
    const MAX_SVG = 200 * 1024;
    const MAX_RASTER_UPLOAD = 300 * 1024;
    const isSvg = file.type === 'image/svg+xml' || /\.svg$/i.test(file.name || '');
    if (isSvg) {
      if (file.size > MAX_SVG) throw new Error('SVG 头像不能超过 200 KB');
      return { blob: file, name: file.name || 'avatar.svg', note: '动态 SVG 头像已更新！' };
    }
    if (!file.type || !file.type.startsWith('image/')) {
      throw new Error('请选择 PNG / JPG / WebP 或 SVG 图片');
    }
    if (file.size > MAX_RAW) throw new Error('原图不能超过 20 MB');
    const needConvert = file.type !== 'image/png' && file.type !== 'image/jpeg';
    if (file.size <= MAX_RASTER_UPLOAD && !needConvert) {
      return { blob: file, name: file.name || 'avatar.png', note: T.avatarSaved };
    }
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => reject(new Error('无法解析该图片，请换一张 PNG / JPG / SVG'));
        im.src = url;
      });
      const maxSide = 512;
      let w = img.naturalWidth || img.width;
      let h = img.naturalHeight || img.height;
      if (w > maxSide || h > maxSide) {
        const ratio = Math.min(maxSide / w, maxSide / h);
        w = Math.max(1, Math.round(w * ratio));
        h = Math.max(1, Math.round(h * ratio));
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      const toBlob = (type, q) => new Promise(res => canvas.toBlob(res, type, q));
      for (const q of [0.88, 0.78, 0.66, 0.52]) {
        const b = await toBlob('image/jpeg', q);
        if (b && b.size <= MAX_RASTER_UPLOAD) {
          return { blob: b, name: 'avatar.jpg', note: `原图已自动压缩至 ${Math.round(b.size / 1024)} KB 并更新头像！` };
        }
      }
      const fallback = await toBlob('image/jpeg', 0.45);
      if (fallback && fallback.size <= 1.8 * 1024 * 1024) {
        return { blob: fallback, name: 'avatar.jpg', note: `原图已自动压缩至 ${Math.round(fallback.size / 1024)} KB 并更新头像！` };
      }
      throw new Error('图片压缩后仍过大，请更换较小的图片');
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  const DICEBEAR_BASE = 'https://stardreamfly.com/imgs/avatars';
  const DICEBEAR_STYLES = [
    { id: 'adventurer-neutral', label: '冒险家' },
    { id: 'avataaars-neutral', label: '卡通' },
    { id: 'bottts', label: '机器人' },
    { id: 'fun-emoji', label: '趣表情' },
    { id: 'lorelei', label: '插画' },
    { id: 'pixel-art', label: '像素风' },
    { id: 'notionists', label: '极简风' },
    { id: 'shapes', label: '几何' },
    { id: 'constellation', label: '星座' },
    { id: 'planets', label: '星球' },
    { id: 'toon-head', label: '漫头' },
    { id: 'thumbs', label: '拇指' }
  ];

  const ORIGINAL_AVATARS = [
    ['astro-cat', '橘猫宇航员'], ['whale', '鲸游星河'], ['fox', '松林睡狐'], ['owl', '夜邮小鸮'],
    ['compass', '北辰罗盘'], ['saturn', '蜜桃土星'], ['glider', '星风纸翼'], ['hourglass', '流金沙漏'],
    ['lighthouse', '暮色灯塔'], ['balloon', '云上热气球'], ['tide', '日出潮汐'], ['camp', '星野营火'],
    ['gamepad', '心动掌机'], ['record', '午夜唱片'], ['jellyfish', '琉光水母'], ['bottle', '星愿漂流瓶'],
    ['orbit', '星轨脉冲'], ['aurora', '霓虹极光'], ['code', '代码星核'], ['eclipse', '引力视界'],
    ['robot', '像素星伴'], ['moon', '月海拾光'], ['terminal', '跃动终端'], ['rocket', '星梦启航']
  ];

  function openAvatarModal(initialTab, initialStyle) {
    detachAvatar?.();
    const u = currentUser;
    const avTrigger = u && dialog.querySelector('#sdt-avatar-trigger');
    const av = u?.avatar_url ? `<img src="${esc(u.avatar_url)}" alt="">` : u ? esc(initials(u)) : accountIcon('star');
    if (!u) {
      dialog.replaceChildren();
      dialog.classList.add('is-wide', 'is-avatar-only');
    }
    let pendingFile = null;
    let previewObjUrl = '';
    let activeTab;
    let activeStyle = initialStyle || DICEBEAR_STYLES[0].id;
    let selectedDiceKey = '';
    let selectionId = 0;
    let selectedOriginal = -1;
    const wrap = document.createElement('div');
    wrap.id = 'sdt-av-overlay';
    wrap.className = 'sdt-av-overlay';
    wrap.innerHTML = `
      <div class="sdt-av-sheet" role="dialog" aria-modal="true" aria-label="更换头像">
        <div class="sdt-av-head">
          <h4 id="sdt-av-heading">${u ? '更换头像' : '星梦头像'}</h4>
          <span class="sdt-av-link-feedback" role="status"></span>
          <button type="button" class="sdt-av-link" title="复制当前分类链接" aria-label="复制当前分类链接">${accountIcon('link')}</button>
          <button type="button" class="sdt-av-close" aria-label="关闭">${accountIcon('close')}</button>
        </div>
        <div class="sdt-av-body">
          <div class="sdt-av-stage">
            <div class="sdt-av-preview" id="sdt-av-live">${av}</div>
            <div class="sdt-av-tips">
              <div class="sdt-av-tip-title">全站统一头像</div>
              <div id="sdt-av-status-text" role="status"></div>
            </div>
          </div>
          <div class="sdt-av-tabs" role="tablist" aria-label="头像类型">
            <button type="button" class="sdt-av-tab" data-av-tab="svg" role="tab">动态 SVG</button>
            <button type="button" class="sdt-av-tab" data-av-tab="png" role="tab">静态 PNG</button>
            <button type="button" class="sdt-av-tab" data-av-tab="gallery" role="tab">预设库 (144)</button>
          </div>
          <div class="sdt-av-panel" data-av-panel="gallery">
            <div class="sdt-av-gallery-split">
              <div class="sdt-av-styles" id="sdt-av-styles">
                <button type="button" class="sdt-av-style-pill sdt-av-style-random" id="sdt-av-random">${accountIcon('shuffle')} 随机一款</button>
                ${DICEBEAR_STYLES.map((s, idx) => `
                  <button type="button" class="sdt-av-style-pill${idx === 0 ? ' is-active' : ''}" data-av-style="${s.id}">${esc(s.label)}</button>
                `).join('')}
              </div>
              <div class="sdt-av-dice-grid" id="sdt-av-dice-grid"></div>
            </div>
            <div class="sdt-av-credit">
              <span>${u ? '确认使用后全站生效' : '登录后可使用'}</span>
              <a href="${DICEBEAR_BASE}/ATTRIBUTION.txt" target="_blank" rel="noopener noreferrer">DiceBear · 授权说明</a>
            </div>
          </div>
          <div class="sdt-av-panel" data-av-panel="custom" hidden>
            <div class="sdt-av-drop" ${u ? '' : 'hidden'} id="sdt-av-drop" tabindex="0" role="button">
              <input type="file" id="sdt-av-file" accept="image/png,image/jpeg,image/webp,image/svg+xml,.svg" hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <span id="sdt-av-drop-text">选择或拖入 PNG、JPG、WebP、SVG</span>
            </div>
            <div class="sdt-av-presets-label">星梦原创 · ${ORIGINAL_AVATARS.length} 款</div>
            <div class="sdt-av-presets" role="group" aria-label="星梦原创头像"></div>
          </div>
        </div>
        <div class="sdt-av-foot">
          ${u?.avatar_url ? `<button type="button" class="sdt-btn sdt-btn-sm sdt-btn-danger" id="sdt-av-reset">恢复默认</button>` : '<span></span>'}
          <div style="display:flex;gap:8px">
            <button type="button" class="sdt-btn sdt-btn-sm" id="sdt-av-cancel">取消</button>
            <button type="button" class="sdt-btn sdt-btn-primary sdt-btn-sm" id="sdt-av-confirm">${u ? '确认使用' : '登录后使用'}</button>
          </div>
        </div>
      </div>
    `;
    dialog.appendChild(wrap);

    const background = dialog.querySelectorAll(':scope > .sdt-split, :scope > .sdt-modal-head');
    background.forEach(el => { el.inert = true; });
    dialog.setAttribute('aria-labelledby', 'sdt-av-heading');
    detachAvatar = () => {
      if (previewObjUrl) URL.revokeObjectURL(previewObjUrl);
      selectionId++;
      wrap.remove();
      background.forEach(el => { el.inert = false; });
      dialog.setAttribute('aria-labelledby', 'sdt-dialog-title');
      dialog.classList.remove('is-avatar-only');
      detachAvatar = null;
    };
    const closeSheet = () => {
      if (!wrap.isConnected) return;
      detachAvatar();
      if (!u) { clearModalHash(); dialog.close(); return; }
      syncModalHash('profile');
      avTrigger.focus({ preventScroll: true });
    };
    const liveEl = wrap.querySelector('#sdt-av-live');
    const statusText = wrap.querySelector('#sdt-av-status-text');
    const dropEl = wrap.querySelector('#sdt-av-drop');
    const dropText = wrap.querySelector('#sdt-av-drop-text');
    const fileEl = wrap.querySelector('#sdt-av-file');
    const confirmBtn = wrap.querySelector('#sdt-av-confirm');
    const resetBtn = wrap.querySelector('#sdt-av-reset');
    const diceGrid = wrap.querySelector('#sdt-av-dice-grid');

    const sheetStatus = saveStatus(wrap.querySelector('.sdt-av-body'));
    const markSelection = (preset, diceKey = '') => {
      selectedDiceKey = diceKey;
      wrap.querySelectorAll('[data-preset]').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn === preset));
      });
      diceGrid.querySelectorAll('.sdt-av-dice-item').forEach(el => {
        el.classList.toggle('is-selected', el.dataset.diceKey === diceKey);
      });
    };
    const selectFile = (file, labelText, preset = null, diceKey = '') => {
      if (!u || !file || confirmBtn.hasAttribute('aria-busy') || resetBtn?.hasAttribute('aria-busy')) return;
      sheetStatus();
      selectionId++;
      markSelection(preset, diceKey);
      pendingFile = file;
      if (!preset) selectedOriginal = -1;
      if (previewObjUrl) URL.revokeObjectURL(previewObjUrl);
      previewObjUrl = URL.createObjectURL(file);
      liveEl.innerHTML = `<img src="${previewObjUrl}" alt="预览">`;
      const summary = labelText || `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
      if (statusText) statusText.textContent = summary;
      dropText.textContent = labelText ? '选择或拖入 PNG、JPG、WebP、SVG' : summary;
      confirmBtn.disabled = false;
    };

    const grid = wrap.querySelector('.sdt-av-presets');
    const feedback = wrap.querySelector('.sdt-av-link-feedback');
    const copy = wrap.querySelector('.sdt-av-link');
    const body = wrap.querySelector('.sdt-av-body');
    const shareStyle = () => activeTab === 'gallery' && activeStyle !== DICEBEAR_STYLES[0].id ? activeStyle : '';
    const syncView = () => {
      syncModalHash('avatar', activeTab, shareStyle());
      feedback.textContent = '';
    };
    copy.addEventListener('click', async () => {
      const hash = modalHash('avatar', activeTab, shareStyle());
      // Shared links must not include private paths, user IDs or query parameters.
      const base = location.hostname === 'stardreamfly.com' && location.pathname === '/blog/'
        ? 'https://stardreamfly.com/blog/' : 'https://stardreamfly.com/';
      feedback.textContent = '复制中…';
      try {
        await navigator.clipboard.writeText(base + hash);
        if (location.hash === hash) feedback.textContent = '链接已复制';
      } catch {
        feedback.textContent = '请复制地址栏链接';
      }
    });

    const clearSelection = () => {
      selectionId++;
      pendingFile = null;
      selectedOriginal = -1;
      if (previewObjUrl) URL.revokeObjectURL(previewObjUrl);
      previewObjUrl = '';
      liveEl.innerHTML = av;
      statusText.textContent = u ? '选择头像预览，确认后全站生效' : '可直接预览，登录后使用';
      fileEl.value = '';
      dropText.textContent = '选择或拖入 PNG、JPG、WebP、SVG';
      confirmBtn.disabled = !!u;
      markSelection(null);
      sheetStatus();
    };

    const selectAsset = async (url, label, button = null, key = '') => {
      if (confirmBtn.hasAttribute('aria-busy') || resetBtn?.hasAttribute('aria-busy')) return;
      const request = ++selectionId;
      pendingFile = null;
      markSelection(button, key);
      liveEl.innerHTML = `<img src="${url}" alt="预览">`;
      liveEl.querySelector('img').addEventListener('error', () => {
        if (request !== selectionId || !wrap.isConnected) return;
        liveEl.innerHTML = accountIcon('star');
        statusText.textContent = '加载失败，请重新选择';
      }, { once: true });
      if (!u) { statusText.textContent = label; return; }
      confirmBtn.disabled = true;
      statusText.textContent = '正在加载所选头像…';
      try {
        const resp = await fetch(url, { credentials: 'omit' });
        const type = url.endsWith('.png') ? 'image/png' : 'image/svg+xml';
        if (!resp.ok || resp.headers.get('Content-Type')?.split(';')[0] !== type) throw new Error();
        const data = await resp.blob();
        if (request !== selectionId || !wrap.isConnected) return;
        selectFile(new File([data], url.split('/').pop(), { type }), label, button, key);
      } catch {
        if (request === selectionId && wrap.isConnected) statusText.textContent = '加载失败，请重新选择';
      }
    };

    // Capture non-bubbling image events before inserting lazy or cached thumbnails.
    for (const parent of [grid, diceGrid]) {
      parent.addEventListener('load', e => {
        if (e.target.matches('.sdt-av-thumb img')) e.target.parentElement.removeAttribute('data-state');
      }, true);
      parent.addEventListener('error', e => {
        const img = e.target;
        if (!img.matches('.sdt-av-thumb img')) return;
        const thumb = img.parentElement;
        thumb.dataset.state = 'error';
        thumb.insertAdjacentHTML('beforeend', accountIcon('sync'));
        const btn = thumb.closest('button');
        btn.title = '头像加载失败，点击重试';
        btn.dataset.name = btn.getAttribute('aria-label') || '';
        btn.setAttribute('aria-label', '重新加载 ' + (btn.dataset.name || btn.textContent.trim()));
      }, true);
      parent.addEventListener('click', e => {
        const btn = e.target.closest('button');
        const thumb = btn?.querySelector('.sdt-av-thumb[data-state="error"]');
        if (!thumb) return;
        e.stopImmediatePropagation();
        if (btn.dataset.name) btn.setAttribute('aria-label', btn.dataset.name);
        else btn.removeAttribute('aria-label');
        delete btn.dataset.name;
        btn.removeAttribute('title');
        thumb.dataset.state = 'pending';
        thumb.querySelector('svg')?.remove();
        const img = thumb.querySelector('img');
        img.src = img.src;
      }, true);
    }
    const thumbnail = (url, cors = false) =>
      `<span class="sdt-av-thumb" data-state="pending"><img src="${url}" alt="" ${cors ? 'crossorigin="anonymous"' : ''} loading="lazy" decoding="async"></span>`;

    const selectOriginal = idx => {
      const [, name] = ORIGINAL_AVATARS[idx];
      const btn = grid.querySelector(`[data-preset="${idx}"]`);
      selectedOriginal = idx;
      selectAsset(btn.querySelector('img').src,
        `${activeTab === 'svg' ? '动态' : '静态'} · ${name}`, btn);
    };
    grid.addEventListener('click', e => {
      const btn = e.target.closest('[data-preset]');
      if (btn) selectOriginal(Number(btn.dataset.preset));
    });
    const renderPresets = () => {
      grid.innerHTML = ORIGINAL_AVATARS.map(([id, name], idx) => `
        <button type="button" class="sdt-av-preset" data-preset="${idx}" aria-pressed="false">
          ${thumbnail(`${DICEBEAR_BASE}/stardream-v1/${id}.${activeTab}`, true)}
          <span>${esc(name)}</span>
        </button>`).join('');
    };
    const selectDiceAvatar = (styleId, num) => {
      const label = DICEBEAR_STYLES.find(item => item.id === styleId).label;
      selectAsset(`${DICEBEAR_BASE}/${styleId}/${num}.svg`, `${label} #${num}`, null, `${styleId}:${num}`);
    };

    const renderDiceGrid = (styleId) => {
      if (activeStyle !== styleId) clearSelection();
      activeStyle = styleId;
      syncView();
      wrap.querySelectorAll('[data-av-style]').forEach(el => {
        el.classList.toggle('is-active', el.dataset.avStyle === styleId);
      });
      const items = [];
      for (let i = 1; i <= 12; i++) {
        const key = `${styleId}:${i}`;
        const sel = selectedDiceKey === key ? ' is-selected' : '';
        items.push(`<button type="button" class="sdt-av-dice-item${sel}" data-dice-key="${key}" data-dice-num="${i}" aria-label="选择预设头像 ${i}">${thumbnail(`${DICEBEAR_BASE}/${styleId}/${i}.svg`)}</button>`);
      }
      diceGrid.innerHTML = items.join('');
      diceGrid.querySelectorAll('.sdt-av-dice-item').forEach(btn => {
        btn.addEventListener('click', () => selectDiceAvatar(styleId, Number(btn.dataset.diceNum)));
      });
    };
    const tabs = Array.from(wrap.querySelectorAll('[data-av-tab]'));
    const switchTab = next => {
      if (next === activeTab) return;
      const selected = selectedOriginal;
      clearSelection();
      activeTab = next;
      for (const tab of tabs) {
        const on = tab.dataset.avTab === next;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
      }
      for (const panel of wrap.querySelectorAll('[data-av-panel]')) {
        panel.hidden = panel.dataset.avPanel !== (next === 'gallery' ? 'gallery' : 'custom');
      }
      body.scrollTop = 0;
      if (next === 'gallery') {
        renderDiceGrid(activeStyle);
        const pill = wrap.querySelector('[data-av-style].is-active');
        const styles = pill.parentElement;
        styles.scrollTop = pill.offsetTop - styles.offsetTop - styles.clientHeight / 2;
      } else {
        syncView();
        renderPresets();
        if (selected >= 0) selectOriginal(selected);
      }
    };
    tabs.forEach((tabBtn, index) => {
      tabBtn.addEventListener('click', () => switchTab(tabBtn.dataset.avTab));
      tabBtn.addEventListener('keydown', e => {
        if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        e.preventDefault();
        const next = tabs[(index + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        next.click();
        next.focus();
      });
    });
    wrap.querySelectorAll('[data-av-style]').forEach(btn => {
      btn.addEventListener('click', () => renderDiceGrid(btn.dataset.avStyle));
    });
    wrap.querySelector('#sdt-av-random')?.addEventListener('click', () => {
      const st = DICEBEAR_STYLES[Math.floor(Math.random() * DICEBEAR_STYLES.length)];
      const num = 1 + Math.floor(Math.random() * 12);
      renderDiceGrid(st.id);
      selectDiceAvatar(st.id, num);
    });

    wrap.addEventListener('click', e => { if (e.target === wrap && !wrap.querySelector('[aria-busy="true"]')) closeSheet(); });
    wrap.querySelector('.sdt-av-close').addEventListener('click', closeSheet);
    wrap.querySelector('#sdt-av-cancel').addEventListener('click', closeSheet);
    dropEl.addEventListener('click', e => { if (e.target !== fileEl) fileEl.click(); });
    dropEl.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileEl.click();
      }
    });
    dropEl.addEventListener('dragover', e => { e.preventDefault(); dropEl.classList.add('is-drag'); });
    dropEl.addEventListener('dragleave', () => dropEl.classList.remove('is-drag'));
    dropEl.addEventListener('drop', e => {
      e.preventDefault(); dropEl.classList.remove('is-drag');
      const f = e.dataTransfer?.files?.[0];
      if (f) selectFile(f);
    });
    fileEl.addEventListener('change', () => {
      const f = fileEl.files?.[0];
      if (f) selectFile(f);
    });
    function updateAvatar(button, reset) {
      const controls = [...wrap.querySelectorAll('button, input')].filter(el => el !== button);
      const busy = reset ? (isEn ? 'Resetting…' : '恢复中…') : (isEn ? 'Uploading…' : '上传中…');
      runSave(button, controls, sheetStatus, async () => {
        const options = { method: reset ? 'DELETE' : 'POST' };
        let message = isEn ? 'Default avatar restored.' : '已恢复默认头像';
        if (!reset) {
          const { blob, name, note } = await prepareAvatarPayload(pendingFile);
          options.body = new FormData();
          options.body.append('file', blob, name);
          message = note || T.avatarSaved;
        }
        const user = savedUser(await api('/v1/me/avatar', options), u.id);
        if (currentUser?.id !== u.id) return;
        currentUser = { ...currentUser, avatar_url: user.avatar_url };
        renderNav();
        if (!wrap.isConnected || !avTrigger.isConnected || !dialog.open) return;
        closeSheet();
        dialog.querySelector('#sdt-avatar-preview').innerHTML = user.avatar_url
          ? `<img src="${esc(user.avatar_url)}" alt="">` : esc(initials(currentUser));
        saveStatus(avTrigger.closest('.sdt-profile-hero'))('success', message);
      }, busy);
    }

    confirmBtn.addEventListener('click', () => {
      if (!u) {
        detachAvatar();
        dialog.classList.remove('is-wide');
        openLoginModal();
      } else if (pendingFile) updateAvatar(confirmBtn, false);
    });
    resetBtn?.addEventListener('click', () => updateAvatar(resetBtn, true));
    if (!dialog.open) dialog.showModal();
    switchTab(initialTab);
    wrap.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
  }

  let detachAvatar = null;

  function openLinkedModal() {
    const route = parseModalHash();
    if (!route) {
      if (detachAvatar) dialog.close();
      return;
    }
    if (route.tab === 'avatar') {
      if (currentUser) openProfileModal('profile', '', route);
      else openAvatarModal(route.sub, route.style);
    } else if (currentUser) {
      openProfileModal(route.tab, route.sub);
    } else if (detachAvatar) dialog.close();
  }

  function accountLoading(label) {
    return `<span class="sdt-loading" role="status"><span aria-hidden="true"><i></i><i></i><i></i></span>${esc(label)}</span>`;
  }

  function openProfileModal(activeTab = 'profile', activeSubTab = '', avatarRoute = null) {
    detachAvatar?.();
    if (!VALID_PROFILE_TABS.has(activeTab)) activeTab = 'profile';
    const subTab = activeTab === 'points' ? (VALID_POINTS_SUBTABS.has(activeSubTab) ? activeSubTab : 'topup') : '';
    if (!avatarRoute) syncModalHash(activeTab, subTab);
    if (!currentUser) { openLoginModal(); return; }
    const previousSide = dialog.querySelector('.sdt-side');
    const previousScroll = [previousSide?.scrollLeft || 0, previousSide?.scrollTop || 0];
    const restoreFocus = previousSide?.contains(document.activeElement);
    dialog.classList.add('is-wide');
    const u = currentUser;
    const av = u.avatar_url ? `<img src="${esc(u.avatar_url)}" alt="">` : esc(initials(u));
    const shieldSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 4 5.5v6.2c0 5 3.4 9.2 8 10.3 4.6-1.1 8-5.3 8-10.3V5.5L12 2zm-1.1 13.4-3-3 1.3-1.3 1.7 1.7 4-4 1.3 1.3-5.3 5.3z"/></svg>`;
    const crownSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 17h18v2H3v-2zm0-2 2-9 5 4 2-6 2 6 5-4 2 9H3z"/></svg>`;
    const sparkSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.6 6.8L21 11l-6.4 2.2L12 20l-2.6-6.8L3 11l6.4-2.2L12 2z"/></svg>`;
    let vipBadge = '';
    if (u.vip_tier === 'max_vip') {
      vipBadge += `<span class="sdt-badge-lux sdt-badge-max">${crownSvg}<span>MAX VIP</span></span>`;
    } else if (u.vip_tier === 'pro_vip') {
      vipBadge += `<span class="sdt-badge-lux sdt-badge-pro">${sparkSvg}<span>PRO VIP</span></span>`;
    }
    if (u.legacy_vip_tier === 'legacy_80') {
      vipBadge += `<span class="sdt-badge-lux sdt-badge-legacy">${sparkSvg}<span>绝版永久 · 8折</span></span>`;
    } else if (u.legacy_vip_tier === 'legacy_85' || u.is_legacy_vip || u.vip_tier === 'free_vip') {
      vipBadge += `<span class="sdt-badge-lux sdt-badge-legacy">${sparkSvg}<span>绝版永久 · 85折</span></span>`;
    }
    const roleBadge = (u.role === 'admin' || u.role === 'super_admin')
      ? `<span class="sdt-badge-lux sdt-badge-admin">${shieldSvg}<span>${u.role === 'super_admin' ? 'SUPER ADMIN' : 'ADMIN'}</span></span>`
      : '';

    dialog.innerHTML = `
      <div class="sdt-modal-head">
        <h3 class="sdt-modal-title" id="sdt-dialog-title">
          <span class="sdt-account-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="currentColor"><path d="M14 3C15.9 12 17 13.1 26 15c-9 1.9-10.1 3-12 12C12.1 18 11 16.9 2 15 11 13.1 12.1 12 14 3Z"/><path d="M24 1.5 25.5 6 30 7.5 25.5 9 24 13.5 22.5 9 18 7.5 22.5 6ZM24 19l1.3 3.7L29 24l-3.7 1.3L24 29l-1.3-3.7L19 24l3.7-1.3Z" opacity=".75"/></svg>
          </span>
          ${isEn ? 'StarDream Account' : '星梦账号'}
          <span class="sdt-section-name"></span>
        </h3>
        <button type="button" class="sdt-modal-close" aria-label="${isEn ? 'Close' : '关闭'}">${accountIcon('close')}</button>
      </div>
      <div class="sdt-split">
        <aside class="sdt-side" aria-label="${isEn ? 'Account settings' : '账号设置'}">
          <button type="button" class="sdt-side-tab ${activeTab==='profile'?'is-active':''}" data-ptab="profile"><svg class="sdt-tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg><span>${isEn?'Profile':'基本资料'}</span></button>
          <button type="button" class="sdt-side-tab ${activeTab==='points'?'is-active':''}" data-ptab="points">${starCoin()}<span>${isEn?'Coins':'星梦币'}</span></button>
          <button type="button" class="sdt-side-tab ${activeTab==='inbox'?'is-active':''}" data-ptab="inbox"><svg class="sdt-tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span>${isEn?'Inbox':'站内信'}</span></button>
          <button type="button" class="sdt-side-tab ${activeTab==='security'?'is-active':''}" data-ptab="security"><svg class="sdt-tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 4.6 3 7.9 7 9 4-1.1 7-4.4 7-9V6z"/><path d="m9.5 12 1.7 1.7 3.5-3.6"/></svg><span>${isEn?'Security':'账号安全'}</span></button>
          <button type="button" class="sdt-side-tab ${activeTab==='promo'?'is-active':''}" data-ptab="promo"><svg class="sdt-tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg><span>${isEn?'Refer':'推广'}</span></button>
          <button type="button" class="sdt-side-tab ${activeTab==='prefs'?'is-active':''}" data-ptab="prefs"><svg class="sdt-tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg><span>${isEn?'Prefs':'偏好设置'}</span></button>
          ${(u.role === 'admin' || u.role === 'super_admin') ? `
            <div class="sdt-side-sep"></div>
            <a class="sdt-side-tab sdt-side-admin" href="https://api.stardreamfly.com/admin" target="_blank" rel="noopener"><svg class="sdt-tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 17.5h7M17.5 14v7"/></svg><span>${isEn?'Admin':'管理后台'}</span>${accountIcon('external')}</a>
          ` : ''}
        </aside>
        <div class="sdt-main" id="sdt-profile-body">
          <div class="sdt-msg" id="sdt-profile-msg" role="status"></div>

          ${activeTab === 'profile' ? `
            <div class="sdt-profile-hero">
              <button type="button" class="sdt-avatar-lg sdt-avatar-editable" id="sdt-avatar-trigger" title="${isEn ? 'Change avatar (animated SVG supported)' : '更换头像（支持动态 SVG）'}" aria-label="${isEn ? 'Change avatar' : '更换头像'}">
                <span class="sdt-avatar-inner" id="sdt-avatar-preview">${av}</span>
                <span class="sdt-avatar-mask" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                </span>
              </button>
              <div class="sdt-profile-meta">
                <div class="sdt-meta-badges">
                  <span class="sdt-badge">UID #${esc(u.id)}</span>
                  ${roleBadge}${vipBadge}
                </div>
                <div class="sdt-meta-line">${esc(u.email || '@' + u.handle)}</div>
                <a class="sdt-home-link" href="https://stardreamfly.com/u/@${encodeURIComponent(u.handle)}" target="_blank" rel="noopener">${isEn ? 'Public profile' : '公开主页'}${accountIcon('external')}</a>
              </div>
              <button type="button" class="sdt-share-open" aria-haspopup="dialog"
                title="${isEn ? 'Share profile card' : '分享名片'}" aria-label="${isEn ? 'Share profile card' : '分享名片'}">${accountIcon('share')}</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px" id="sdt-inline-fields">
              ${[
                { key: 'handle', label: T.handleLabel, val: u.handle, prefix: '@', max: 24, ph: T.handlePlaceholder },
                { key: 'nickname', label: T.nickLabel, val: u.nickname, max: 32, ph: T.nickPlaceholder },
                { key: 'signature', label: T.sigLabel, val: u.signature || '', max: 120, ph: T.sigPlaceholder },
                { key: 'introduction', label: T.introLabel, val: u.introduction || '', max: 400, ph: T.introPlaceholder, area: true },
              ].map(f => `
                <div class="sdt-info-row" data-field-box="${f.key}">
                  <div style="flex:1;min-width:0">
                    <div class="sdt-info-label">${esc(f.label)}</div>
                    <div class="sdt-info-val" data-view="${f.key}">${f.val ? esc((f.prefix||'') + f.val) : '<span style="color:var(--sdt-ink2);font-weight:400">未设置</span>'}</div>
                    <div data-editor="${f.key}" style="display:none;margin-top:6px">
                      ${f.area
                        ? `<textarea class="sdt-textarea" data-inp="${f.key}" aria-label="${esc(f.label)}" maxlength="${f.max}" placeholder="${esc(f.ph)}">${esc(f.val)}</textarea>`
                        : `<input class="sdt-input" data-inp="${f.key}" type="text" maxlength="${f.max}" value="${esc(f.val)}" placeholder="${esc(f.ph)}">`}
                      ${f.key==='handle' ? '<div class="sdt-handle-hint" id="sdt-handle-hint" style="margin-top:4px"></div>' : ''}
                      <div style="display:flex;gap:8px;margin-top:8px">
                        <button type="button" class="sdt-btn sdt-btn-primary sdt-btn-sm" data-save-field="${f.key}">${isEn?'Save':'保存'}</button>
                        <button type="button" class="sdt-btn sdt-btn-sm" data-cancel-field="${f.key}">${isEn?'Cancel':'取消'}</button>
                      </div>
                    </div>
                  </div>
                  <button type="button" class="sdt-edit-btn" data-edit-field="${f.key}"
                    title="${isEn ? 'Edit ' : '编辑'}${esc(f.label)}" aria-label="${isEn ? 'Edit ' : '编辑'}${esc(f.label)}">${accountIcon('edit')}</button>
                </div>
              `).join('')}
            </div>
          ` : activeTab === 'points' ? `
            <div class="sdt-points-card" title="${isEn ? '1 RMB = 1 coin · Up to 6 decimal places' : '1 元 = 1 星梦币 · 全站通用 · 支持 6 位小数'}">
              <div class="sdt-wallet-label">
                ${starCoin()}
                <span>${isEn ? 'Available balance' : '可用余额'}</span>
                <span id="sdt-pts-disc" style="display:none"></span>
              </div>
              <div class="sdt-points-val"><span id="sdt-pts-balance">—</span><small>${isEn ? 'Coins' : '星梦币'}</small></div>
              <div id="sdt-pts-sub">
                <span>${isEn ? 'Earned' : '累计获得'} <b>—</b></span>
                <span>${isEn ? 'Spent' : '累计消耗'} <b>—</b></span>
              </div>
              <div class="sdt-wallet-actions">
                <button type="button" class="sdt-btn sdt-btn-sm" id="sdt-checkin-btn" disabled>加载中…</button>
                <button type="button" class="sdt-btn sdt-btn-sm" id="sdt-sync-pay-btn">${accountIcon('sync')}同步充值到账</button>
              </div>
            </div>
            <div class="sdt-subtabs" id="sdt-pts-subtabs" role="group" aria-label="星梦币服务">
              <button type="button" class="sdt-subtab is-active" data-subtab="topup">充值星梦币</button>
              <button type="button" class="sdt-subtab" data-subtab="vip">开通会员</button>
              <button type="button" class="sdt-subtab" data-subtab="cdk">卡密兑换</button>
              <button type="button" class="sdt-subtab" data-subtab="tx">收支明细</button>
            </div>
            <div class="sdt-subpanel is-active" data-subpanel="topup">
              <div class="sdt-billing-notice" id="sdt-billing-notice">首充送 6%，之后单笔满 50 元送 6%。支付页显示基础面额，赠币随充值到账。</div>
              <div style="font-size:12.5px;font-weight:650;color:var(--sdt-ink);margin-top:10px;margin-bottom:8px">支付宝直充星梦币（OPCPay · 1 RMB = 1 星梦币）</div>
              <div class="sdt-pkg-grid" id="sdt-pkg-grid">${accountLoading('正在加载档位')}</div>
            </div>
            <div class="sdt-subpanel" data-subpanel="vip">
              <div style="font-size:12.5px;font-weight:650;color:var(--sdt-ink);margin-bottom:8px">星梦全平台会员（星梦币一键开通，不影响首充福利）</div>
              <div class="sdt-plan-grid" id="sdt-plan-grid">${accountLoading('正在加载会员方案')}</div>
            </div>
            <div class="sdt-subpanel" data-subpanel="cdk">
              <div class="sdt-pwd-box" style="display:flex;flex-direction:column;gap:10px">
                <div style="font-size:13px;font-weight:650;color:var(--sdt-ink)">CDK / 卡密兑换（星梦币或 Pro / Max 会员）</div>
                <div style="font-size:12px;color:var(--sdt-ink2);line-height:1.6">输入星梦官方活动或管理员发放的卡密，兑换后星梦币或会员时长将立即生效并发送站内信通知。</div>
                <div class="sdt-row">
                  <input id="sdt-cdk-input" class="sdt-input" type="text" maxlength="48" placeholder="输入卡密，如 SD-XXXX-XXXX-XXXX" autocomplete="off">
                  <button type="button" class="sdt-btn sdt-btn-primary sdt-btn-sm" id="sdt-cdk-btn" style="height:40px;padding:0 16px">立即兑换</button>
                </div>
              </div>
            </div>
            <div class="sdt-subpanel" data-subpanel="tx">
              <div class="sdt-svc-filters sdt-tx-bar" role="group" aria-label="收支分类">
                <button type="button" class="sdt-svc-pill is-active" data-tx-scope="regular" aria-pressed="true">日常收支</button>
                <button type="button" class="sdt-svc-pill" data-tx-scope="usage" aria-pressed="false">星门用量</button>
                <button type="button" class="sdt-svc-pill" data-tx-scope="all" aria-pressed="false">全部流水</button>
              </div>
              <div class="sdt-tx-list" id="sdt-tx-list" aria-label="收支记录" role="region" tabindex="0"></div>
              <div class="sdt-tx-status" aria-live="polite"></div>
              <button type="button" class="sdt-tx-more" hidden>加载更多</button>
            </div>
          ` : activeTab === 'inbox' ? `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
              <div class="sdt-svc-filters" id="sdt-inbox-filters">
                <button type="button" class="sdt-svc-pill is-active" data-svc="all">全部服务号</button>
                <button type="button" class="sdt-svc-pill" data-svc="vip">会员与财务</button>
                <button type="button" class="sdt-svc-pill" data-svc="security">安全中心</button>
                <button type="button" class="sdt-svc-pill" data-svc="official">官方公告</button>
              </div>
              <button type="button" class="sdt-btn sdt-btn-sm" id="sdt-inbox-readall">全部已读</button>
            </div>
            <div class="sdt-svc-feed" id="sdt-inbox-list">${accountLoading('正在加载消息')}</div>
          ` : activeTab === 'security' ? `
            <div id="sdt-unbind-captcha-slot"></div>
            <div class="sdt-pwd-box" id="sdt-ident-box">
              <div style="font-size:13.5px;font-weight:600;margin-bottom:10px">${esc(T.oauthSection)}</div>
              <div class="sdt-ident-list" id="sdt-ident-list">${accountLoading('正在加载绑定账号')}</div>
            </div>
            <div class="sdt-pwd-box">
              <div style="font-size:13.5px;font-weight:600;margin-bottom:10px">${esc(u.has_password ? T.pwdSectionChange : T.pwdSectionSet)}</div>
              <div class="sdt-pwd-inner">
                ${u.has_password ? `
                  <div class="sdt-field">
                    <label for="sdt-cur-pwd">${esc(T.curPwdLabel)}</label>
                    <input id="sdt-cur-pwd" class="sdt-input" type="password" autocomplete="current-password" placeholder="${esc(T.curPwdPlaceholder)}">
                  </div>
                ` : ''}
                <div class="sdt-field">
                  <label for="sdt-new-pwd">${esc(T.newPwdLabel)}</label>
                  <input id="sdt-new-pwd" class="sdt-input" type="password" autocomplete="new-password" minlength="8" maxlength="128" placeholder="${esc(T.newPwdPlaceholder)}">
                </div>
                <button type="button" class="sdt-btn sdt-btn-primary sdt-btn-sm" id="sdt-pwd-save-btn">${esc(T.pwdSaveBtn)}</button>
              </div>
            </div>
            <div class="sdt-footer-actions">
              <button type="button" class="sdt-btn sdt-btn-sm sdt-btn-danger" id="sdt-logout-btn">${esc(T.signOut)}</button>
              <button type="button" class="sdt-btn sdt-btn-sm sdt-btn-danger" id="sdt-logout-all-btn">${esc(T.signOutAll)}</button>
            </div>
          ` : activeTab === 'promo' ? `
            <div id="sdt-ref-box"><div style="color:var(--sdt-ink2);font-size:12.5px">${isEn ? 'Loading your link…' : '正在读取推荐链接…'}</div></div>
          ` : `
            <label class="sdt-pref-card sdt-privacy" for="sdt-show-nsfw">
              <span class="sdt-age-mark" aria-hidden="true">18+</span>
              <span class="sdt-age-copy">
                <strong>${isEn?'Show 18+ content':'显示成人内容'}</strong>
                <small id="sdt-age-info">${isEn?'Hidden by default in the directory, search and rankings. Available to adults only.':'默认在导航、搜索和榜单中隐藏。仅限年满 18 周岁的用户开启。'}</small>
              </span>
              <input id="sdt-show-nsfw" type="checkbox" role="switch" aria-describedby="sdt-age-info" aria-controls="sdt-nsfw-agree-row" aria-label="${isEn?'Show 18+ content':'显示 18+ 成人内容'}" ${u.show_nsfw ? 'checked' : ''}>
            </label>
            <label class="sdt-agree" id="sdt-nsfw-agree-row" ${u.show_nsfw ? '' : 'hidden'}>
              <input id="sdt-nsfw-agree" type="checkbox" ${u.show_nsfw ? 'checked' : ''}>
              <span>${isEn ? 'I confirm I am 18 or older and agree to the <a href="'+TERMS_URL+'#adult" target="_blank" rel="noopener">18+ content terms</a>.' : '我确认已年满 18 周岁，并同意<a href="'+TERMS_URL+'#adult" target="_blank" rel="noopener">《18+ 内容条款》</a>，自愿查看且自行承担相应责任。'}</span>
            </label>
            <div class="sdt-save-row">
              <button type="button" class="sdt-btn sdt-btn-primary" id="sdt-pref-save-btn">${isEn?'Save preferences':'保存偏好设置'}</button>
            </div>
          `}
        </div>
      </div>`;

    const msgEl = dialog.querySelector('#sdt-profile-msg');
    dialog.querySelector('.sdt-modal-close').addEventListener('click', () => { dialog.classList.remove('is-wide'); dialog.close(); });
    const selected = dialog.querySelector('[data-ptab].is-active');
    selected.setAttribute('aria-current', 'page');
    dialog.querySelector('.sdt-section-name').textContent = selected.textContent.trim();
    const side = selected.parentElement;
    side.scrollLeft = previousScroll[0];
    side.scrollTop = previousScroll[1];
    dialog.querySelectorAll('[data-ptab]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn !== selected) openProfileModal(btn.dataset.ptab);
      });
    });

    if (activeTab === 'profile') {
      dialog.querySelector('.sdt-share-open').addEventListener('click', () => openShareCard(currentUser));
      const avTrigger = dialog.querySelector('#sdt-avatar-trigger');
      avTrigger.addEventListener('click', () => {
        saveStatus(avTrigger.closest('.sdt-profile-hero'))();
        openAvatarModal('svg');
      });

      dialog.querySelectorAll('[data-edit-field]').forEach(btn => {
        const k = btn.dataset.editField;
        const box = dialog.querySelector(`[data-field-box="${k}"]`);
        const view = box.querySelector(`[data-view="${k}"]`);
        const editor = box.querySelector(`[data-editor="${k}"]`);
        const inp = box.querySelector(`[data-inp="${k}"]`);
        const saveBtn = box.querySelector(`[data-save-field="${k}"]`);
        const cancelBtn = box.querySelector(`[data-cancel-field="${k}"]`);

        const status = saveStatus(editor);
        inp.addEventListener('input', () => status());
        btn.addEventListener('click', () => {
          status();
          view.style.display = 'none';
          btn.style.display = 'none';
          editor.style.display = 'block';
          inp.focus();
        });
        cancelBtn.addEventListener('click', () => {
          status();
          inp.value = currentUser[k] || '';
          editor.style.display = 'none';
          view.style.display = '';
          btn.style.display = '';
          btn.focus({ preventScroll: true });
        });

        if (k === 'handle') {
          const handleHint = box.querySelector('#sdt-handle-hint');
          inp.addEventListener('input', () => {
            clearTimeout(handleCheckTimer);
            const val = inp.value.trim();
            if (!val || val.toLowerCase() === currentUser.handle.toLowerCase()) {
              handleHint.textContent = ''; handleHint.className = 'sdt-handle-hint'; return;
            }
            handleHint.textContent = '正在检测可用性…';
            handleHint.className = 'sdt-handle-hint';
            handleCheckTimer = setTimeout(async () => {
              try {
                const r = await api('/v1/users/handle-available?handle=' + encodeURIComponent(val));
                if (inp.disabled || inp.value.trim() !== val || !inp.isConnected) return;
                handleHint.textContent = r.available ? ('✓ ' + T.handleOk) : ('✕ ' + (r.reason || '不可用'));
                handleHint.className = 'sdt-handle-hint ' + (r.available ? 'is-ok' : 'is-err');
              } catch {}
            }, 300);
          });
        }

        saveBtn.addEventListener('click', () => runSave(saveBtn, [inp, cancelBtn], status, async () => {
          if (k === 'handle') {
            clearTimeout(handleCheckTimer);
            box.querySelector('#sdt-handle-hint').textContent = '';
          }
          const res = await api('/v1/me', {
            method: 'PATCH', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ [k]: inp.value.trim() }),
          });
          const user = savedUser(res, u.id);
          if (typeof user[k] !== 'string') throw new Error(unconfirmed);
          if (currentUser?.id !== u.id) return;
          currentUser = { ...currentUser, [k]: user[k] };
          renderNav();
          if (!box.isConnected || !dialog.open) return;
          inp.value = user[k];
          view.textContent = user[k] ? (k === 'handle' ? '@' : '') + user[k] : (isEn ? 'Not set' : '未设置');
          if (k === 'handle') {
            dialog.querySelector('.sdt-home-link').href = 'https://stardreamfly.com/u/@' + encodeURIComponent(user.handle);
            if (!user.email) dialog.querySelector('.sdt-meta-line').textContent = '@' + user.handle;
          }
          if (!currentUser.avatar_url) dialog.querySelector('#sdt-avatar-preview').textContent = initials(currentUser);
          editor.style.display = 'none';
          view.style.display = btn.style.display = '';
          btn.focus({ preventScroll: true });
          return T.saved;
        }));
      });
    }

    if (activeTab === 'points') {
      const balEl = dialog.querySelector('#sdt-pts-balance');
      const subEl = dialog.querySelector('#sdt-pts-sub');
      const discEl = dialog.querySelector('#sdt-pts-disc');
      const chkBtn = dialog.querySelector('#sdt-checkin-btn');
      const syncBtn = dialog.querySelector('#sdt-sync-pay-btn');
      const pkgGrid = dialog.querySelector('#sdt-pkg-grid');
      const planGrid = dialog.querySelector('#sdt-plan-grid');
      const txEl = dialog.querySelector('#sdt-tx-list');
      const txStatus = dialog.querySelector('.sdt-tx-status');
      const txMore = dialog.querySelector('.sdt-tx-more');
      const txFilters = dialog.querySelectorAll('[data-tx-scope]');
      let txScope = 'regular';
      let txCursor = '';
      let txRequest = 0;
      async function loadHistory(append = false) {
        const request = ++txRequest;
        const params = new URLSearchParams({ scope: txScope });
        if (append && txCursor) {
          params.set('before', txCursor);
        } else {
          txCursor = '';
          txEl.replaceChildren();
          txEl.scrollTop = 0;
        }
        txMore.hidden = true;
        txEl.setAttribute('aria-busy', 'true');
        txStatus.innerHTML = accountLoading(append ? '正在加载更多明细' : '正在加载明细');
        try {
          const page = await api('/v1/points/transactions?' + params);
          if (request !== txRequest || !txEl.isConnected) return;
          const rows = page.transactions;
          const previousHeight = txEl.scrollHeight;
          const dates = new Intl.DateTimeFormat('zh-CN', {
            dateStyle: 'short', timeStyle: 'medium', hour12: false,
            timeZone: window.StarDreamAuth?.timezone || undefined,
          });
          txEl.insertAdjacentHTML('beforeend', rows.map(t => {
            const credit = Number(t.delta_display) > 0;
            return `
              <div class="sdt-tx-row">
                <span class="sdt-flow-icon" data-credit="${credit}">${accountIcon(credit ? 'credit' : 'debit')}</span>
                <div><div>${esc(t.note || t.source)}</div><time>${esc(dates.format(new Date(t.created_at)))}</time></div>
                <strong data-credit="${credit}">${credit ? '+' : ''}${esc(t.delta_display)}</strong>
              </div>`;
          }).join(''));
          if (append && rows.length) txEl.scrollTop = previousHeight;
          txCursor = page.next_before || '';
          txMore.textContent = '加载更多';
          txMore.hidden = !txCursor;
          txStatus.textContent = txEl.childElementCount ? '' : ({
            regular: '暂无日常收支，星门扣费可在「星门用量」查看。',
            usage: '暂无星门用量记录。', all: '暂无收支记录。',
          })[txScope];
        } catch (err) {
          if (request !== txRequest) return;
          txStatus.textContent = err.message || '明细加载失败';
          txMore.textContent = '重试';
          txMore.hidden = false;
        } finally {
          if (request === txRequest) txEl.setAttribute('aria-busy', 'false');
        }
      }
      txFilters.forEach(btn => btn.addEventListener('click', () => {
        if (txScope === btn.dataset.txScope) return;
        txScope = btn.dataset.txScope;
        txFilters.forEach(filter => {
          filter.classList.toggle('is-active', filter === btn);
          filter.setAttribute('aria-pressed', String(filter === btn));
        });
        loadHistory();
      }));
      txMore.addEventListener('click', () => loadHistory(Boolean(txCursor)));
      async function loadPoints(refreshHistory = true) {
        if (refreshHistory && txEl.closest('.sdt-subpanel').classList.contains('is-active')) loadHistory();
        try {
          const [p, b] = await Promise.all([api('/v1/points/me'), api('/v1/billing/status').catch(() => null)]);
          if (!balEl.isConnected) return;
          balEl.textContent = p.balance_display || '0.00';
          balEl.nextElementSibling.hidden = false;
          const totals = subEl.querySelectorAll('b');
          totals[0].textContent = p.total_earned || '0.00';
          totals[1].textContent = p.total_spent || '0.00';
          if (p.member_discount && p.member_discount < 1) {
            discEl.style.display = 'inline-flex';
            discEl.textContent = `会员消费 ${Math.round(p.member_discount * 100) / 10} 折`;
          }
          const paid = p.vip_tier === 'pro_vip' || p.vip_tier === 'max_vip';
          chkBtn.disabled = !!p.checked_in_today || !p.can_checkin;
          chkBtn.classList.toggle('sdt-checkin-done', !!p.checked_in_today);
          chkBtn.textContent = p.checked_in_today
            ? '今日已签到'
            : paid ? `盲盒签到 ${p.checkin_range || '0.08~0.30'}` : `每日签到 +${p.checkin_range || '0.01'}`;
          if (p.checked_in_today) chkBtn.insertAdjacentHTML('afterbegin', accountIcon('check'));
          chkBtn.title = paid ? '会员每日盲盒签到，随机拆出星梦币' : '每天签到领 0.01 星梦币；开通 Pro / Max 会员可升级为 0.08~0.50 盲盒签到';
          if (b?.topup_packages?.length) {
            const isFirst = b.eligible_for_first_bonus ?? !!b.is_first_topup;
            const notice = document.getElementById('sdt-billing-notice');
            if (notice && b.first_topup_notice) {
              notice.textContent = b.first_topup_notice + (b.topup_campaign && !isFirst ? ' 本期首充奖励已领取。' : '');
            }
            pkgGrid.innerHTML = b.topup_packages.map(pk => {
              const total = isFirst ? pk.first_total : pk.regular_total;
              const tag = isFirst ? `${b.topup_campaign ? '活动首充' : '首充'} +${pk.first_bonus}` : (Number(pk.regular_bonus) > 0 ? `赠 +${pk.regular_bonus}` : '');
              return `
                <button type="button" class="sdt-pkg-card" data-topup-sku="${esc(pk.sku)}">
                  <div class="sdt-pkg-top"><span class="sdt-pkg-price">¥${pk.price_rmb}</span>${tag ? `<span class="sdt-pkg-tag">${esc(tag)}</span>` : ''}</div>
                  <div class="sdt-pkg-sub">实得 <b>${esc(total)}</b> 星梦币</div>
                </button>
              `;
            }).join('');
            pkgGrid.querySelectorAll('[data-topup-sku]').forEach(btn => {
              btn.addEventListener('click', async () => {
                btn.disabled = true; showToast('正在创建支付宝收银台…', 'info');
                try {
                  const res = await api('/v1/billing/topup/checkout', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ sku: btn.dataset.topupSku, return_url: location.href }),
                  });
                  if (res.checkout_url) window.open(res.checkout_url, '_blank', 'noopener');
                  showMsg(msgEl, '已打开支付宝收银台，支付完成后会自动到账（5 分钟内每 5 秒检查一次），也可以点「同步充值到账」。', false);
                  startPayPoll();
                } catch (err) {
                  showMsg(msgEl, err.message || '创建订单失败', true);
                } finally { btn.disabled = false; }
              });
            });
          } else {
            pkgGrid.textContent = b ? '暂无可用档位' : '充值档位加载失败，请稍后重试。';
          }
          if (b?.membership_plans?.length) {
            planGrid.innerHTML = b.membership_plans.map(pl => `
              <div class="sdt-pkg-card" style="cursor:default">
                <div class="sdt-pkg-top"><span style="font-weight:700;font-size:13.5px">${esc(pl.name)}</span><span class="sdt-pkg-price" style="font-size:15px">${pl.price_coins} 币</span></div>
                <div class="sdt-pkg-sub">${esc(pl.highlight)}</div>
                <div class="sdt-pkg-sub">每日盲盒签到 ${esc(pl.checkin_range)} 币</div>
                <button type="button" class="sdt-btn sdt-btn-primary sdt-btn-sm" style="margin-top:6px" data-sub-sku="${esc(pl.sku)}">星梦币立即开通</button>
              </div>
            `).join('');
            planGrid.querySelectorAll('[data-sub-sku]').forEach(btn => {
              btn.addEventListener('click', async () => {
                btn.disabled = true; showMsg(msgEl, '', false);
                try {
                  await api('/v1/billing/membership/subscribe', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ sku: btn.dataset.subSku }),
                  });
                  showMsg(msgEl, '会员开通成功！赠币已自动入账。', false);
                  const me = await api('/v1/me').catch(() => null);
                  if (me && me.user) { currentUser = me.user; renderNav(); }
                  loadPoints();
                } catch (err) {
                  showMsg(msgEl, err.message || '开通失败', true);
                } finally { btn.disabled = false; }
              });
            });
          } else {
            planGrid.textContent = b ? '暂无可用方案' : '会员方案加载失败，请稍后重试。';
          }
        } catch (err) {
          if (!balEl.isConnected) return;
          if (pkgGrid.querySelector('.sdt-loading')) pkgGrid.textContent = '充值档位加载失败，请稍后重试。';
          if (planGrid.querySelector('.sdt-loading')) planGrid.textContent = '会员方案加载失败，请稍后重试。';
          if (chkBtn.disabled && chkBtn.textContent === '加载中…') chkBtn.textContent = '签到暂不可用';
          balEl.textContent = '余额暂不可用';
          balEl.nextElementSibling.hidden = true;
          showMsg(msgEl, err.message || '余额加载失败', true);
        }
      }
      chkBtn.addEventListener('click', async () => {
        chkBtn.disabled = true; showMsg(msgEl, '', false);
        try {
          const r = await api('/v1/points/checkin', { method: 'POST' });
          coinBurst(chkBtn, '+' + r.reward);
          setCheckin(true);
          showMsg(msgEl, `签到成功！+${r.reward} 星梦币`, false);
          loadPoints();
        } catch (err) { showMsg(msgEl, err.message || T.netErr, true); loadPoints(); }
      });
      // 自动轮询在模块级运行（见 payPoll），这里只负责把状态画到当前弹窗上。
      const startPayPoll = () => payPoll.start();
      payPoll.bind({
        render(active) {
          if (!document.body.contains(syncBtn)) return;
          syncBtn.classList.toggle('sdt-polling', active);
          syncBtn.innerHTML = active
            ? '<span class="sdt-spin" aria-hidden="true"></span>正在等待到账…'
            : `${accountIcon('sync')}同步充值到账`;
        },
        credited(r) {
          if (!document.body.contains(syncBtn)) return;
          showMsg(msgEl, `充值已到账！入账 ${r.credited_coins} 星梦币（含加赠 ${r.bonus_display || '0.00'}）`, false);
          loadPoints();
        },
      });
      syncBtn.addEventListener('click', async () => {
        syncBtn.disabled = true; showToast('正在同步支付宝到账状态…', 'info');
        try {
          const r = await api('/v1/billing/topup/sync', { method: 'POST' });
          if (r.credited_coins > 0) {
            showMsg(msgEl, `同步成功！入账 ${r.credited_coins} 星梦币（含加赠 ${r.bonus_display || '0.00'}）`, false);
          } else {
            showMsg(msgEl, '暂无待入账的支付宝充值记录', false);
          }
          loadPoints(); refreshBell();
        } catch (err) { showMsg(msgEl, err.message || '同步失败', true); }
        finally { syncBtn.disabled = false; }
      });
      const cdkInput = dialog.querySelector('#sdt-cdk-input');
      const cdkBtn = dialog.querySelector('#sdt-cdk-btn');
      if (cdkBtn && cdkInput) {
        cdkBtn.addEventListener('click', async () => {
          const code = cdkInput.value.trim();
          if (!code) { showMsg(msgEl, '请先输入卡密 CDK', true); return; }
          cdkBtn.disabled = true; showMsg(msgEl, '', false);
          try {
            const r = await api('/v1/billing/cdk/redeem', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ code }),
            });
            cdkInput.value = '';
            showMsg(msgEl, r.message || '卡密兑换成功！', false);
            const me = await api('/v1/me').catch(() => null);
            if (me && me.user) { currentUser = me.user; renderNav(); }
            loadPoints(); refreshBell();
          } catch (err) {
            showMsg(msgEl, err.message || '兑换失败', true);
          } finally { cdkBtn.disabled = false; }
        });
      }
      const subTabsEl = dialog.querySelector('#sdt-pts-subtabs');
      if (subTabsEl) {
        const activateSub = (target) => {
          subTabsEl.querySelectorAll('[data-subtab]').forEach(b => {
            const active = b.dataset.subtab === target;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          dialog.querySelectorAll('[data-subpanel]').forEach(p => p.classList.toggle('is-active', p.dataset.subpanel === target));
          if (target === 'tx') loadHistory();
          syncModalHash('points', target);
        };
        activateSub(subTab);
        subTabsEl.querySelectorAll('[data-subtab]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (!btn.classList.contains('is-active')) activateSub(btn.dataset.subtab);
          });
        });
      }
      loadPoints(false);
    }

    if (activeTab === 'inbox') {
      const listEl = dialog.querySelector('#sdt-inbox-list');
      const filtersEl = dialog.querySelector('#sdt-inbox-filters');
      let curSvc = 'all';
      let cachedItems = null;
      const SVC_META = {
        vip: {
          name: '星梦会员服务',
          cls: 'is-vip',
          group: 'vip',
          ico: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17h18v2H3v-2zm0-2 2-9 5 4 2-6 2 6 5-4 2 9H3z"/></svg>',
        },
        billing: {
          name: '星梦财务管家',
          cls: 'is-billing',
          group: 'vip',
          ico: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15v1h-2v-1a3.5 3.5 0 0 1-2.6-1.3l1.4-1.3a2 2 0 0 0 1.7.9c.9 0 1.4-.4 1.4-1s-.5-.9-1.8-1.2c-1.8-.4-2.9-1.1-2.9-2.6a2.6 2.6 0 0 1 2.3-2.5V6h2v1a3.3 3.3 0 0 1 2.2 1.1l-1.3 1.3a1.9 1.9 0 0 0-1.4-.7c-.8 0-1.3.4-1.3.9s.5.8 1.9 1.1c1.9.5 2.8 1.2 2.8 2.7a2.8 2.8 0 0 1-2.4 2.6z"/></svg>',
        },
        security: {
          name: '星梦安全中心',
          cls: 'is-security',
          group: 'security',
          ico: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4 5.5v6.2c0 5 3.4 9.2 8 10.3 4.6-1.1 8-5.3 8-10.3V5.5L12 2zm-1.1 13.4-3-3 1.3-1.3 1.7 1.7 4-4 1.3 1.3-5.3 5.3z"/></svg>',
        },
        official: {
          name: '星梦启航官方',
          cls: 'is-official',
          group: 'official',
          ico: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.6 6.8L21 11l-6.4 2.2L12 20l-2.6-6.8L3 11l6.4-2.2L12 2z"/></svg>',
        },
      };
      function classifySvc(n) {
        const text = `${n.title || ''} ${n.content || ''}`;
        if (n.user_id === 0 || n.kind === 'announcement') return SVC_META.official;
        if (/会员|Pro|Max|续费|权益/.test(text)) return SVC_META.vip;
        if (/绑定|解绑|密码|登录|安全/.test(text)) return SVC_META.security;
        if (n.kind === 'billing' || /星梦币|充值|加赠|卡密|CDK|奖励|余额/.test(text)) return SVC_META.billing;
        return SVC_META.official;
      }
      function paintInbox() {
        if (!cachedItems) return;
        const items = cachedItems.filter(n => curSvc === 'all' || classifySvc(n).group === curSvc);
        listEl.innerHTML = items.length ? items.map(n => {
          const svc = classifySvc(n);
          const dt = new Date(n.created_at).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
          return `
            <div class="sdt-svc-msg ${n.is_read ? '' : 'is-unread'}" data-nid="${n.id}">
              <div class="sdt-svc-av ${svc.cls}">
                ${svc.ico}
                ${n.is_read ? '' : '<span class="sdt-svc-dot"></span>'}
              </div>
              <div class="sdt-svc-col">
                <div class="sdt-svc-meta">
                  <span class="sdt-svc-name">${svc.name}</span>
                  <span class="sdt-svc-tag">官方</span>
                  <span class="sdt-svc-time">${dt}</span>
                </div>
                <div class="sdt-svc-bubble">
                  <div class="sdt-svc-title">${esc(n.title)}</div>
                  <div class="sdt-svc-body">${esc(n.content)}</div>
                  ${n.link ? `<a class="sdt-svc-link" href="${esc(n.link)}" target="_blank" rel="noopener">查看详情 ↗</a>` : ''}
                </div>
              </div>
            </div>
          `;
        }).join('') : '<div style="color:var(--sdt-ink2);font-size:12.5px;padding:12px 4px">该服务号暂无新消息。</div>';
        listEl.querySelectorAll('[data-nid]').forEach(row => {
          row.addEventListener('click', async () => {
            if (!row.classList.contains('is-unread')) return;
            row.classList.remove('is-unread');
            row.querySelector('.sdt-svc-dot')?.remove();
            const hit = cachedItems.find(x => String(x.id) === String(row.dataset.nid));
            if (hit) hit.is_read = true;
            try {
              const r = await api('/v1/notifications/' + row.dataset.nid + '/read', { method: 'POST' });
              updateBellDot(r.unread_count || 0);
            } catch {}
          });
        });
      }
      async function loadInbox() {
        try {
          const d = await api('/v1/notifications?kind=all');
          updateBellDot(d.unread_count || 0);
          cachedItems = d.items || [];
          paintInbox();
        } catch (err) {
          listEl.innerHTML = `<div style="color:var(--sdt-ink2);font-size:12.5px">${esc(err.message || '加载失败')}</div>`;
        }
      }
      if (filtersEl) {
        filtersEl.querySelectorAll('[data-svc]').forEach(b => {
          b.addEventListener('click', () => {
            curSvc = b.dataset.svc;
            filtersEl.querySelectorAll('[data-svc]').forEach(x => x.classList.toggle('is-active', x.dataset.svc === curSvc));
            paintInbox();
          });
        });
      }
      const readAll = dialog.querySelector('#sdt-inbox-readall');
      const readStatus = saveStatus(readAll.parentElement);
      readAll.addEventListener('click', () => runSave(readAll, [], readStatus, async () => {
        await api('/v1/notifications/read-all', { method: 'POST' });
        loadInbox();
        return isEn ? 'All marked as read.' : '已全部标为已读';
      }, isEn ? 'Updating…' : '标记中…'));
      loadInbox();
    }

    if (activeTab === 'security') {
      const pwdSaveBtn = dialog.querySelector('#sdt-pwd-save-btn');
      const curPwd = dialog.querySelector('#sdt-cur-pwd');
      const newPwd = dialog.querySelector('#sdt-new-pwd');
      const status = saveStatus(pwdSaveBtn);
      [curPwd, newPwd].forEach(input => input?.addEventListener('input', () => status()));
      pwdSaveBtn.addEventListener('click', () => {
        if (curPwd && !curPwd.value) {
          status('error', T.curPwdPlaceholder);
          curPwd.focus();
          return;
        }
        if (newPwd.value.length < 8) {
          status('error', isEn ? 'Enter at least 8 characters.' : '新密码至少需要 8 个字符。');
          newPwd.focus();
          return;
        }
        runSave(pwdSaveBtn, [curPwd, newPwd], status, async () => {
          const res = await api('/v1/me/password', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ current_password: curPwd?.value || '', new_password: newPwd.value }),
          });
          const user = savedUser(res, u.id);
          if (!user.has_password) throw new Error(unconfirmed);
          if (currentUser?.id !== u.id) return;
          currentUser = { ...currentUser, has_password: true };
          newPwd.value = '';
          if (curPwd) curPwd.value = '';
          if (!pwdSaveBtn.isConnected || !dialog.open) return;
          if (!curPwd) {
            openProfileModal('security');
            const next = dialog.querySelector('#sdt-pwd-save-btn');
            next.focus({ preventScroll: true });
            saveStatus(next)('success', T.pwdSaved);
            return;
          }
          return T.pwdSaved;
        });
      });

      async function doLogout(endpoint) {
        try { await api(endpoint, { method: 'POST' }); } catch {}
        currentUser = null; renderNav(); dialog.close();
        window.dispatchEvent(new CustomEvent('sdt:profile-updated', { detail: null }));
      }
      dialog.querySelector('#sdt-logout-btn').addEventListener('click', () => doLogout('/v1/auth/logout'));
      dialog.querySelector('#sdt-logout-all-btn').addEventListener('click', () => doLogout('/v1/auth/logout-all'));

      const identListEl = dialog.querySelector('#sdt-ident-list');
      api('/v1/me/identities').then(res => {
        if (!identListEl.isConnected) return;
        const bound = new Set((res.identities || []).map(x => x.provider));
        const rows = [
          { id: 'github', label: 'GitHub', icon: GITHUB_SVG, enabled: oauthProviders.github },
          { id: 'google', label: 'Google', icon: GOOGLE_SVG, enabled: oauthProviders.google },
        ].filter(p => bound.has(p.id) || p.enabled);
        if (!rows.length) { dialog.querySelector('#sdt-ident-box')?.remove(); return; }
        identListEl.innerHTML = rows.map(p => {
          const isBound = bound.has(p.id);
          return `<div class="sdt-ident-row">
            <span class="sdt-ident-name">${p.icon}<span>${p.label}</span>${isBound ? `<span class="sdt-badge sdt-badge-ok">${esc(T.oauthBound)}</span>` : ''}</span>
            ${isBound
              ? `<button type="button" class="sdt-btn sdt-btn-sm sdt-btn-danger" data-unbind="${p.id}">${esc(T.oauthUnbind)}</button>`
              : `<a class="sdt-btn sdt-btn-sm" href="${esc(oauthStartURL(p.id, 'bind'))}">${esc(T.oauthBind)}</a>`}
          </div>`;
        }).join('');
        identListEl.querySelectorAll('[data-unbind]').forEach(btn => {
          btn.addEventListener('click', async () => {
            const prov = btn.dataset.unbind;
            const provLabel = prov === 'github' ? 'GitHub' : prov === 'google' ? 'Google' : prov;
            btn.disabled = true; showMsg(msgEl, '', false);
            try {
              const cap = await api('/v1/me/identities/' + encodeURIComponent(prov) + '/captcha', { method: 'POST' });
              await loadStarLockSDK(cap.sdk_url);
              if (starlockWidget && typeof starlockWidget.destroy === 'function') {
                try { starlockWidget.destroy(); } catch {}
              }
              await new Promise((resolve, reject) => {
                let settled = false;
                const done = fn => v => {
                  if (settled) return;
                  settled = true;
                  overlay.remove();
                  fn(v);
                };
                dialog.querySelector('#sdt-unbind-overlay')?.remove();
                const overlay = document.createElement('div');
                overlay.id = 'sdt-unbind-overlay';
                overlay.className = 'sdt-av-overlay';
                overlay.innerHTML = `
                  <div class="sdt-av-sheet" style="width:min(400px,100%)" role="dialog" aria-modal="true" aria-label="解绑安全验证">
                    <div class="sdt-av-head">
                      <h4>安全验证 · 解绑 ${esc(provLabel)}</h4>
                      <button type="button" class="sdt-av-close" aria-label="关闭">${accountIcon('close')}</button>
                    </div>
                    <div class="sdt-av-body" style="align-items:center;padding:18px">
                      <div style="font-size:12.5px;color:var(--sdt-ink2);text-align:center">请完成下方星锁人机验证以确认解绑 ${esc(provLabel)} 账号</div>
                      <div id="sdt-unbind-inline-slot" style="width:100%;display:flex;justify-content:center;min-height:220px"></div>
                    </div>
                  </div>
                `;
                dialog.appendChild(overlay);
                overlay.addEventListener('click', e => { if (e.target === overlay) done(reject)(new Error('已取消解绑验证')); });
                overlay.querySelector('.sdt-av-close').addEventListener('click', () => done(reject)(new Error('已取消解绑验证')));

                const slotEl = overlay.querySelector('#sdt-unbind-inline-slot');
                starlockWidget = renderChallenge(cap, slotEl, {
                  siteKey: cap.site_key,
                  sessionTicket: cap.session_ticket,
                  displayMode: 'inline',
                  onSuccess: done(async ({ token }) => {
                    try {
                      const qs = '?challenge_nonce=' + encodeURIComponent(cap.challenge_nonce) + '&starlock_token=' + encodeURIComponent(token);
                      await api('/v1/me/identities/' + encodeURIComponent(prov) + qs, { method: 'DELETE' });
                      resolve();
                    } catch (e) { reject(e); }
                  }),
                  onClose: done(() => reject(new Error('已取消解绑验证'))),
                  onError: done((e) => {
                    const msg = typeof e === 'string' ? e : ((e && (e.message || e.code)) || T.captchaFailed);
                    reject(new Error(msg));
                  }),
                  onExpire: done(() => reject(new Error('验证码已过期，请重试'))),
                });
              });
              openProfileModal('security');
              showMsg(dialog.querySelector('#sdt-profile-msg'), T.oauthUnboundMsg, false);
            } catch (err) { showMsg(msgEl, err.message || T.netErr, true); btn.disabled = false; }
          });
        });
      }).catch(() => {
        identListEl.textContent = '绑定账号加载失败，请稍后重试。';
        identListEl.setAttribute('role', 'alert');
      });
    }

    if (activeTab === 'promo') {
      const box = dialog.querySelector('#sdt-ref-box');
      const paint = (view) => {
        const slugOn = !!view.promo_enabled;
        const locked = !!view.slug_locked || Boolean(view.slug);
        box.innerHTML = `
          <div class="sdt-ref-stack">
            <section class="sdt-ref-share">
              <h4>${accountIcon('link')}${isEn ? 'Your referral link' : '专属推荐链接'}</h4>
              <p>${isEn ? 'Registrations via your link count toward your referrals, including Google and GitHub.' : '好友通过此链接使用邮箱、Google 或 GitHub 注册，均计入你的推荐。'}</p>
              <div class="sdt-row">
                <input id="sdt-ref-link" class="sdt-input" aria-label="${isEn ? 'Referral link' : '推荐链接'}" type="text" readonly value="${esc(view.link)}">
                <button type="button" class="sdt-btn sdt-btn-primary" id="sdt-ref-copy" title="${isEn ? 'Copy link' : '复制链接'}" aria-label="${isEn ? 'Copy referral link' : '复制推荐链接'}">${accountIcon('copy')}</button>
              </div>
            </section>
            <div class="sdt-ref-stats">
              <div class="sdt-ref-stat">${accountIcon('visits')}<small>${isEn ? 'Total visits' : '累计推荐访问'}</small><b>${esc(view.hits || 0)}</b></div>
              <div class="sdt-ref-stat">${accountIcon('join')}<small>${isEn ? 'Sign-ups' : '推荐注册'}</small><b>${esc(view.signups || 0)}</b></div>
            </div>
            <section class="sdt-ref-settings">
              <label class="sdt-pref-card" for="sdt-ref-on">
                <span><b>${isEn ? 'Use custom link' : '使用专属推广链接'}</b>
                  <small>${isEn ? 'Turning this off restores the default code.' : '关闭后，推荐链接将使用系统默认码。'}</small>
                </span>
                <input id="sdt-ref-on" role="switch" type="checkbox" ${slugOn ? 'checked' : ''}>
              </label>
              <div id="sdt-ref-slug-wrap" style="${slugOn ? '' : 'display:none'}">
              ${locked ? `
                <div class="sdt-ref-locked">
                  ${accountIcon('lock')}
                  <div>
                    <b>${isEn ? 'Locked suffix' : '专属后缀已锁定'}</b> <code>${esc(view.slug)}</code>
                    <small>${isEn ? 'You can set your suffix only once. It cannot be changed.' : '每个账号只能设置一次专属后缀，设置后无法修改。'}</small>
                  </div>
                </div>
              ` : `
                <div class="sdt-pwd-box" style="display:flex;flex-direction:column;gap:10px">
                  <div class="sdt-field" style="margin:0">
                    <label for="sdt-ref-slug">${isEn ? 'Custom suffix (one-time only)' : '自定义专属后缀（仅支持设置 1 次，设置后永久锁定）'}</label>
                    <input id="sdt-ref-slug" class="sdt-input" type="text" maxlength="32" autocomplete="off" value="" placeholder="${isEn ? '3–32 lowercase letters, numbers, or hyphens' : '3–32 位小写字母、数字或短横线，如 star-pro'}">
                  </div>
                  <div style="font-size:12px;color:var(--sdt-ink2)">预览：<code id="sdt-ref-preview">${esc(view.link)}</code></div>
                  <div><button type="button" class="sdt-btn sdt-btn-primary sdt-btn-sm" id="sdt-ref-save">${isEn ? 'Confirm & Lock Suffix' : '确认设置并永久锁定'}</button></div>
                </div>
              `}
              </div>
            </section>
          </div>
        `;
        const toggle = box.querySelector('#sdt-ref-on');
        const toggleStatus = saveStatus(toggle.closest('label'));
        toggle.addEventListener('change', () => {
          const enabled = toggle.checked;
          runSave(toggle, [saveBtn, slugInput], toggleStatus, async () => {
            try {
              const next = await api('/v1/me/referral', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ promo_enabled: enabled }),
              });
              if (next?.promo_enabled !== enabled) throw new Error(unconfirmed);
              paint(next);
              saveStatus(box.querySelector('#sdt-ref-on').closest('label'))('success', enabled
                ? (isEn ? 'Custom link enabled.' : '已开启专属推广链接')
                : (isEn ? 'Default code restored.' : '已切换回默认推荐码'));
            } catch (err) {
              toggle.checked = slugOn;
              throw err;
            }
          });
        });
        box.querySelector('#sdt-ref-copy').addEventListener('click', async () => {
          const input = box.querySelector('#sdt-ref-link');
          input.focus();
          input.select();
          let ok = false;
          try {
            if (navigator.clipboard && window.isSecureContext) {
              await navigator.clipboard.writeText(input.value);
              ok = true;
            }
          } catch {}
          if (!ok) {
            try { ok = document.execCommand('copy'); } catch {}
          }
          if (ok) {
            const button = box.querySelector('#sdt-ref-copy');
            button.innerHTML = accountIcon('check');
            setTimeout(() => { button.innerHTML = accountIcon('copy'); }, 1600);
          }
          showMsg(msgEl, ok ? (isEn ? 'Link copied.' : '链接已复制。') : (isEn ? 'Link selected. Press Command+C.' : '链接已选中，按 Command+C 复制。'), false);
        });
        const slugInput = box.querySelector('#sdt-ref-slug');
        const previewEl = box.querySelector('#sdt-ref-preview');
        if (slugInput && previewEl) {
          slugInput.addEventListener('input', () => {
            const v = slugInput.value.trim().toLowerCase();
            previewEl.textContent = v ? `https://stardreamfly.com/?ref=${v}` : view.link;
          });
        }
        const saveBtn = box.querySelector('#sdt-ref-save');
        if (saveBtn) {
          const slugStatus = saveStatus(saveBtn.parentElement);
          slugInput.addEventListener('input', () => slugStatus());
          saveBtn.addEventListener('click', () => {
            const slug = (slugInput?.value || '').trim().toLowerCase();
            if (!slug) { slugStatus('error', isEn ? 'Enter a suffix.' : '请先输入要设置的专属后缀'); slugInput.focus(); return; }
            if (!confirm(`确认将专属推广后缀设为「${slug}」吗？设置后将永久锁定，不可再次修改。`)) return;
            runSave(saveBtn, [toggle, slugInput], slugStatus, async () => {
              const next = await api('/v1/me/referral', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ promo_enabled: true, slug }),
              });
              if (next?.slug !== slug) throw new Error(unconfirmed);
              paint(next);
              saveStatus(box.querySelector('#sdt-ref-on').closest('label'))('success',
                isEn ? 'Custom suffix saved and locked.' : '专属推广后缀已保存并锁定');
            });
          });
        }
      };
      api('/v1/me/referral').then(paint).catch((err) => {
        box.innerHTML = `<div style="color:var(--sdt-ink2);font-size:12.5px">${esc(err.message || T.netErr)}</div>`;
      });
    }

    if (activeTab === 'prefs') {
      const savePrefBtn = dialog.querySelector('#sdt-pref-save-btn');
      const nsfwBox = dialog.querySelector('#sdt-show-nsfw');
      const nsfwRow = dialog.querySelector('#sdt-nsfw-agree-row');
      const consent = dialog.querySelector('#sdt-nsfw-agree');
      const status = saveStatus(savePrefBtn);
      const edited = () => {
        nsfwRow.hidden = !nsfwBox.checked;
        if (!nsfwBox.checked) consent.checked = false;
        nsfwRow.classList.remove('is-shake');
        consent.removeAttribute('aria-invalid');
        if (nsfwBox.checked !== currentUser?.show_nsfw) {
          status('dirty', isEn ? 'Unsaved changes' : '有未保存的更改');
        } else status();
      };
      nsfwBox.addEventListener('change', edited);
      consent.addEventListener('change', edited);

      const showResult = enabled => enabled
        ? (isEn ? 'Saved · 18+ content is visible' : '已保存 · 18+ 内容已开启')
        : (isEn ? 'Saved · 18+ content is hidden' : '已保存 · 18+ 内容已隐藏');

      function followSave(request) {
        return runSave(savePrefBtn, [nsfwBox, consent], status, async () => {
          const enabled = await request;
          nsfwBox.checked = consent.checked = enabled;
          nsfwRow.hidden = !enabled;
          return showResult(enabled);
        });
      }

      // Reopening the panel while the request is pending must follow the same result.
      if (pendingPreference?.userId === u.id) {
        nsfwBox.checked = consent.checked = pendingPreference.nsfw;
        nsfwRow.hidden = !nsfwBox.checked;
        followSave(pendingPreference.request);
      }
      savePrefBtn.addEventListener('click', () => {
        const nsfw = nsfwBox.checked;
        if (nsfw && !consent.checked) {
          consent.setAttribute('aria-invalid', 'true');
          consent.focus();
          status('error', isEn ? 'Please confirm the 18+ terms first.' : '请先确认年龄并同意《18+ 内容条款》');
          nsfwRow.classList.add('is-shake');
          return;
        }
        if (savePrefBtn.disabled) return;
        const request = api('/v1/me', {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ show_nsfw: nsfw, nsfw_agree: nsfw && consent.checked }),
        }).then(res => {
          const user = savedUser(res, u.id);
          if (user.show_nsfw !== nsfw) throw new Error(unconfirmed);
          if (currentUser?.id === u.id) {
            currentUser = { ...currentUser, show_nsfw: nsfw };
            window.dispatchEvent(new CustomEvent('sdt:profile-updated', { detail: currentUser }));
          }
          return nsfw;
        }).finally(() => {
          if (pendingPreference?.request === request) pendingPreference = null;
        });
        pendingPreference = { userId: u.id, nsfw, request };
        followSave(request);
      });
    }

    if (!dialog.open) dialog.showModal();
    if (restoreFocus) selected.focus({ preventScroll: true });
    selected.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    if (avatarRoute) openAvatarModal(avatarRoute.sub, avatarRoute.style);
  }

  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('cancel', e => {
    if (!detachAvatar) return;
    e.preventDefault();
    dialog.querySelector('#sdt-av-cancel')?.click();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    detachAvatar?.();
    dialog.classList.remove('is-wide');
    clearModalHash();
  });
  navBtn.addEventListener('click', () => currentUser ? openProfileModal() : openLoginModal());

  // Ensure all StarDream family topbars include "+更多" consistently
  try {
    const sdtLinks = document.querySelector('.sdt-links');
    if (sdtLinks && !sdtLinks.querySelector('a[href*="/more/"]')) {
      const moreA = document.createElement('a');
      moreA.dataset.sdt = 'more';
      moreA.href = 'https://stardreamfly.com/more/support';
      moreA.textContent = '+更多';
      sdtLinks.appendChild(moreA);
    }
  } catch {}

  renderNav();
  const params = new URLSearchParams(window.location.search);
  const authStatus = params.get('auth');
  const authErr = params.get('auth_err');
  const pending = authStatus || authErr ? loginHint(PENDING_LOGIN) : '';
  if (authStatus || authErr) {
    if (pending) writeSiteCookie(PENDING_LOGIN, '', 0);
    params.delete('auth');
    params.delete('auth_err');
    const qs = params.toString();
    history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
  }

  const loadViewer = () => api('/v1/me');
  const initialViewer = typeof window.sdtInitialViewer === 'function' && /^(www\.)?stardreamfly\.com$/.test(location.hostname)
    ? window.sdtInitialViewer('nav', loadViewer)
    : loadViewer();
  Promise.all([
    api('/v1/auth/providers').then(p => {
      oauthProviders = { github: !!p.github, google: !!p.google };
      renderLoginProviders(); // The user may have opened the dialog while this was loading.
    }).catch(() => {}),
    initialViewer.then(res => {
      if (!res?.user) return;
      currentUser = { ...res.user };
      if (!authErr && (authStatus === 'ok' || authStatus === 'new') && (pending === 'github' || pending === 'google')) {
        rememberLogin(pending);
      }
      renderNav();
    }).catch(() => {}),
  ]).then(() => {
    // Wait for both the viewer and the login providers before interpreting shared links.
    window.addEventListener('hashchange', openLinkedModal);
    if (authErr) {
      openLoginModal();
      showMsg(dialog.querySelector('#sdt-login-msg'), T.oauthErrMap[authErr] || T.netErr, true);
    } else if (currentUser && (authStatus === 'new' || authStatus === 'bound') && parseModalHash()?.tab !== 'avatar') {
      openProfileModal();
      if (authStatus === 'bound') showMsg(dialog.querySelector('#sdt-profile-msg'), T.oauthBoundMsg, false);
    } else openLinkedModal();
  });

  // Passive anonymized browser fingerprint collection (once per browser session, zero PII)
  try {
    if (!sessionStorage.getItem('sdt_fp_sent_v2')) {
      sessionStorage.setItem('sdt_fp_sent_v2', '1');
      (async () => {
        try {
          const fmtRange = (v) => (v && v.length >= 2 ? v[0] + ', ' + v[1] : '');
          let glRenderer = '', glVendor = '', glLimits;
          try {
            const cv = document.createElement('canvas');
            const gl = cv.getContext('webgl') || cv.getContext('experimental-webgl');
            if (gl) {
              const ext = gl.getExtension('WEBGL_debug_renderer_info');
              if (ext) {
                glVendor = String(gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) || '');
                glRenderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
              }
              glLimits = {
                max_texture: Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0),
                max_cube: Number(gl.getParameter(gl.MAX_CUBE_MAP_TEXTURE_SIZE) || 0),
                max_renderbuffer: Number(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) || 0),
                max_viewport: fmtRange(gl.getParameter(gl.MAX_VIEWPORT_DIMS)),
                line_width_range: fmtRange(gl.getParameter(gl.ALIASED_LINE_WIDTH_RANGE)),
                point_size_range: fmtRange(gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)),
              };
            }
          } catch {}

          let uach;
          try {
            if (navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === 'function') {
              const hv = await navigator.userAgentData.getHighEntropyValues([
                'platform', 'platformVersion', 'architecture', 'bitness', 'wow64', 'formFactors', 'fullVersionList',
              ]);
              uach = {
                platform: hv.platform || '',
                platformVersion: hv.platformVersion || '',
                architecture: hv.architecture || '',
                bitness: hv.bitness || '',
                wow64: Boolean(hv.wow64),
                formFactors: Array.isArray(hv.formFactors) ? hv.formFactors : [],
                fullVersionList: Array.isArray(hv.fullVersionList)
                  ? hv.fullVersionList.map((b) => b.brand + '/' + b.version)
                  : [],
              };
            }
          } catch {}

          let webgpu;
          try {
            if (navigator.gpu && typeof navigator.gpu.requestAdapter === 'function') {
              const adapter = await Promise.race([
                navigator.gpu.requestAdapter(),
                new Promise((r) => setTimeout(() => r(null), 1200)),
              ]);
              if (adapter && adapter.info) {
                webgpu = {
                  vendor: String(adapter.info.vendor || ''),
                  architecture: String(adapter.info.architecture || ''),
                };
              }
            }
          } catch {}

          let audio;
          try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) {
              const ctx = new AC();
              audio = { base_latency: Number(ctx.baseLatency || 0), output_latency: Number(ctx.outputLatency || 0) };
              ctx.close().catch(() => {});
            }
          } catch {}

          const conn = navigator.connection;
          const net = conn
            ? { effective_type: String(conn.effectiveType || ''), rtt: Number(conn.rtt || 0), downlink: Number(conn.downlink || 0) }
            : undefined;
          const jsSignals = {
            screen: screen.width + 'x' + screen.height,
            avail_w: screen.availWidth || 0,
            avail_h: screen.availHeight || 0,
            avail_top: screen.availTop || 0,
            color_depth: screen.colorDepth || 24,
            dpr: window.devicePixelRatio || 1,
            tz: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
            langs: navigator.languages || [navigator.language],
            platform: navigator.platform || '',
            cores: navigator.hardwareConcurrency || 0,
            mem: navigator.deviceMemory || 0,
            touch: navigator.maxTouchPoints || 0,
            webdriver: Boolean(navigator.webdriver),
            webgl: glRenderer,
            webgl_vendor: glVendor,
            js_heap_limit: Number((performance && performance.memory && performance.memory.jsHeapSizeLimit) || 0),
          };
          if (glLimits) jsSignals.webgl_limits = glLimits;
          if (uach) jsSignals.uach = uach;
          if (webgpu) jsSignals.webgpu = webgpu;
          if (audio) jsSignals.audio = audio;
          if (net) jsSignals.net = net;

          fetch(API_BASE + '/v1/fingerprints/collect', {
            method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              site: window.location.host + (window.location.pathname.startsWith('/blog') ? '/blog' : ''),
              js_signals: jsSignals,
            }),
          }).catch(() => {});
        } catch {}
      })();
    }
  } catch {}
})();
