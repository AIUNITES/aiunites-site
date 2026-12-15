/**
 * AIUNITES admin sign-in: a 6-digit code sent by email (Supabase). No passwords.
 * Only a Supabase account with app_metadata.role = "admin" gets in. People cannot set that role themselves.
 * This hides the admin pages from visitors. It does not protect the files in data/, which anyone can open.
 */
(function () {
  'use strict';
  var URL_ = 'https://qcmsgdyvarkprmavevzq.supabase.co';
  var KEY = 'sb_publishable_oXJ7R244ZtGaRrTjCLImQw_HwjxcBCo';
  var TOKEN = 'sb-qcmsgdyvarkprmavevzq-auth-token';
  var USER_KEY = 'aiunites_currentUser';
  var LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js';
  var SRI = 'sha384-52qrr4g2otI6DO3GY9aVkrMvpcIQmZsUFXzMF3SqV/x7cWDxfdXmNBaNj1lio1MV';
  var loading = null, client = null;

  // The library is fetched only when it is needed.
  function connect() {
    if (!loading) loading = new Promise(function (ok, no) {
      var s = document.createElement('script');
      s.src = LIB; s.integrity = SRI; s.crossOrigin = 'anonymous';
      s.onload = function () { client = window.supabase.createClient(URL_, KEY); ok(client); };
      s.onerror = function () { loading = null; s.remove(); no(new Error('Failed to fetch')); };
      document.head.appendChild(s);
    });
    return loading;
  }
  function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function hasRole(u) { return !!(u && u.app_metadata && u.app_metadata.role === 'admin'); }

  function isAdmin() {
    var u = read(USER_KEY), s = read(TOKEN);
    return !!(u && u.isAdmin === true && s && hasRole(s.user));
  }

  function forget() {
    var u = read(USER_KEY);
    if (u && u.isAdmin) localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN);
    localStorage.removeItem('aiunites_admin_session');
    localStorage.removeItem('aiunites_stats_auth');
  }

  function signOut() {
    var end = client ? client.auth.signOut({ scope: 'local' }).catch(function () {}) : Promise.resolve();
    forget();
    return end.then(forget);
  }

  /** Asks Supabase whether this is still an admin. Resolves false only on a clear no, so being offline does not sign anyone out. */
  function verify() {
    if (!isAdmin()) return Promise.resolve(false);
    return connect().then(function (c) { return c.auth.getUser(); }).then(function (r) {
      if (r.error) {
        var gone = r.error.name === 'AuthSessionMissingError' || (r.error.status >= 400 && r.error.status < 500 && r.error.status !== 429);
        if (!gone) return true;
      } else if (hasRole(r.data.user)) return true;
      return signOut().then(function () { return false; });
    }).catch(function () { return true; });
  }

  function explain(err) {
    var code = (err && err.code) || '', msg = (err && err.message) || '';
    if (code === 'not_admin') return msg;
    if (code === 'over_email_send_rate_limit' || (err && err.status === 429)) return 'Too many codes were requested. Wait a minute, then try again.';
    if (code === 'otp_expired' || /expired|invalid/i.test(msg)) return 'That code is wrong or has expired. Check it, or send a new one.';
    if (/fetch|network/i.test(msg)) return 'Could not reach the sign-in service. Check your connection and try again.';
    return msg || 'Something went wrong. Please try again.';
  }

  var F = 'width:100%;box-sizing:border-box;background:rgba(0,0,0,.5);border:1px solid #4b5563;border-radius:8px;padding:11px 14px;margin:5px 0 16px;color:#fff;font-size:16px;font-family:inherit';
  var B = 'width:100%;background:#6366f1;border:0;border-radius:8px;padding:12px;color:#fff;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit';
  var K = 'background:none;border:0;padding:6px 0;color:#a5b4fc;font-size:13px;text-decoration:underline;cursor:pointer;font-family:inherit';
  var T = 'color:#c7d2fe;font-size:13px;line-height:1.5;margin:0 0 14px;overflow-wrap:anywhere';
  var HTML =
    '<div data-msg role="alert" hidden style="background:#7f1d1d;color:#fff;border-radius:8px;padding:9px 12px;margin:0 0 14px;font-size:13px"></div>' +
    '<form data-s="email"><label style="color:#a5b4fc;font-size:13px">Email<input type="email" name="email" autocomplete="email" required style="' + F + '"></label>' +
    '<button style="' + B + '">Email me a code</button></form>' +
    '<form data-s="code" hidden><p style="' + T + '">If <b data-to></b> is an admin address, a 6-digit code is on its way. Check your spam folder too.</p>' +
    '<label style="color:#a5b4fc;font-size:13px">6-digit code<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]*" maxlength="12" required style="' + F + ';letter-spacing:.3em;text-align:center"></label>' +
    '<button style="' + B + '">Sign in</button>' +
    '<button type="button" data-back style="' + K + '">Send a new code or change email</button></form>';

  /** Puts the sign-in form inside el. onAdmin() runs once an admin is signed in. */
  function mount(el, onAdmin) {
    el.innerHTML = HTML;
    var q = function (s) { return el.querySelector(s); };
    var fe = q('[data-s=email]'), fc = q('[data-s=code]'), box = q('[data-msg]'), email = '';
    function say(t) { box.hidden = !t; box.textContent = t || ''; }
    function show(code) { fe.hidden = code; fc.hidden = !code; (code ? fc.elements.code : fe.elements.email).focus(); }
    function run(form, work) {
      form.addEventListener('submit', function (e) {
        e.preventDefault(); say('');
        var b = form.querySelector('button'); b.disabled = true;
        work().catch(function (err) { console.warn('[AIUAdmin]', err); say(explain(err)); }).then(function () { b.disabled = false; });
      });
    }
    run(fe, async function () {
      email = fe.elements.email.value.trim().toLowerCase();
      // shouldCreateUser false: this form never makes an account.
      var r = await (await connect()).auth.signInWithOtp({ email: email, options: { shouldCreateUser: false } });
      if (r.error && r.error.code !== 'otp_disabled' && !/signups not allowed/i.test(r.error.message)) throw r.error;
      q('[data-to]').textContent = email; fc.reset(); show(true);
    });
    run(fc, async function () {
      var r = await (await connect()).auth.verifyOtp({ email: email, token: fc.elements.code.value.replace(/\D/g, ''), type: 'email' });
      if (r.error) throw r.error;
      var u = r.data.user;
      if (!hasRole(u)) {
        await signOut(); fe.reset(); show(false);
        throw Object.assign(new Error('You signed in, but that account is not an admin.'), { code: 'not_admin' });
      }
      localStorage.setItem(USER_KEY, JSON.stringify({ username: 'admin', displayName: (u.user_metadata && u.user_metadata.display_name) || 'Admin', isAdmin: true, loginTime: Date.now() }));
      onAdmin();
    });
    q('[data-back]').addEventListener('click', function () { say(''); show(false); });
  }

  // A sign-in left over from the old password login no longer counts.
  try {
    var old = read(USER_KEY);
    if (old && old.isAdmin && !isAdmin()) localStorage.removeItem(USER_KEY);
    localStorage.removeItem('aiunites_stats_auth');
  } catch (e) { /* storage is blocked in this browser */ }

  window.AIUAdmin = { isAdmin: isAdmin, verify: verify, signOut: signOut, mount: mount };
})();
