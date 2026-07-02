/* ============================================================
   BIBLIOVERSE — AUTH (LocalStorage-based)
   ============================================================ */
'use strict';

const Auth = (() => {
  const USERS_KEY   = 'bv_users';
  const SESSION_KEY = 'bv_session';

  /* ── Internal helpers ── */
  function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; }
    catch { return {}; }
  }
  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  function getSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)); }
    catch { return null; }
  }
  function setSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }
  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  /* ── Hash (simple, not cryptographic — demo only) ── */
  function simpleHash(str) {
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) + hash) ^ str.charCodeAt(i);
    }
    return (hash >>> 0).toString(36);
  }

  /* ── Public API ── */
  function signup({ name, email, password }) {
    const users = getUsers();
    const key   = email.toLowerCase();
    if (users[key]) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    users[key] = {
      name,
      email: key,
      passwordHash: simpleHash(password),
      createdAt: Date.now(),
    };
    saveUsers(users);
    const sessionUser = { name, email: key };
    setSession(sessionUser);
    return { ok: true, user: sessionUser };
  }

  function login({ email, password }) {
    const users = getUsers();
    const key   = email.toLowerCase();
    const user  = users[key];
    if (!user) {
      return { ok: false, error: 'No account found with this email.' };
    }
    if (user.passwordHash !== simpleHash(password)) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }
    const sessionUser = { name: user.name, email: key };
    setSession(sessionUser);
    return { ok: true, user: sessionUser };
  }

  function logout() {
    clearSession();
  }

  function currentUser() {
    return getSession();
  }

  function isLoggedIn() {
    return !!getSession();
  }

  return { signup, login, logout, currentUser, isLoggedIn };
})();


/* ============================================================
   AUTH MODAL CONTROLLER
   ============================================================ */
const AuthModal = (() => {
  let currentFace = 'login'; // 'login' | 'signup'

  const overlay      = document.getElementById('auth-modal-overlay');
  const flipContainer = document.getElementById('auth-flip-container');
  const closeBtn     = document.getElementById('modal-close');

  const loginForm    = document.getElementById('login-form');
  const signupForm   = document.getElementById('signup-form');

  const switchToSignup = document.getElementById('switch-to-signup');
  const switchToLogin  = document.getElementById('switch-to-login');

  const loginSubmit  = document.getElementById('login-submit');
  const signupSubmit = document.getElementById('signup-submit');

  const pwStrengthBar = document.getElementById('pw-bar');

  /* ── Open / Close ── */
  function open(face = 'login') {
    overlay.classList.add('open');
    overlay.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';
    if (face !== currentFace) flip(face);
    // Focus first input
    setTimeout(() => {
      const input = overlay.querySelector('input');
      if (input) input.focus();
    }, 100);
  }

  function close() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    clearAllErrors();
    resetForms();
  }

  function flip(face) {
    currentFace = face;
    if (face === 'signup') {
      flipContainer.classList.add('flipped');
    } else {
      flipContainer.classList.remove('flipped');
    }
    clearAllErrors();
  }

  /* ── Validation helpers ── */
  function setError(inputEl, errorEl, msg) {
    inputEl.classList.add('error');
    inputEl.classList.remove('success');
    if (errorEl) errorEl.textContent = msg;
    inputEl.closest('.auth-face').classList.add('shake');
    setTimeout(() => inputEl.closest('.auth-face').classList.remove('shake'), 500);
  }

  function setSuccess(inputEl, errorEl) {
    inputEl.classList.remove('error');
    inputEl.classList.add('success');
    if (errorEl) errorEl.textContent = '';
  }

  function clearAllErrors() {
    overlay.querySelectorAll('input').forEach(inp => {
      inp.classList.remove('error', 'success');
    });
    overlay.querySelectorAll('.form-error').forEach(el => {
      el.textContent = '';
    });
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function resetForms() {
    loginForm.reset();
    signupForm.reset();
    if (pwStrengthBar) { pwStrengthBar.style.width = '0%'; }
  }

  /* ── Password strength ── */
  function calcStrength(pw) {
    let score = 0;
    if (pw.length >= 8)  score++;
    if (pw.length >= 12) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score; // 0–5
  }

  const strengthColors = ['#f43f5e','#f59e0b','#f59e0b','#10b981','#7c3aed','#7c3aed'];
  const strengthWidths  = ['0%','20%','40%','60%','85%','100%'];

  document.getElementById('signup-password')?.addEventListener('input', e => {
    const score = calcStrength(e.target.value);
    if (pwStrengthBar) {
      pwStrengthBar.style.width      = strengthWidths[score];
      pwStrengthBar.style.background = strengthColors[score];
    }
  });

  /* ── Toggle password visibility ── */
  document.getElementById('login-pw-toggle')?.addEventListener('click', () => {
    const inp = document.getElementById('login-password');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  });
  document.getElementById('signup-pw-toggle')?.addEventListener('click', () => {
    const inp = document.getElementById('signup-password');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  });

  /* ── Login submit ── */
  loginForm?.addEventListener('submit', e => {
    e.preventDefault();
    const emailInp = document.getElementById('login-email');
    const pwInp    = document.getElementById('login-password');
    const emailErr = document.getElementById('login-email-error');
    const pwErr    = document.getElementById('login-password-error');
    let valid = true;

    if (!validateEmail(emailInp.value)) {
      setError(emailInp, emailErr, 'Please enter a valid email address.');
      valid = false;
    } else { setSuccess(emailInp, emailErr); }

    if (pwInp.value.length < 1) {
      setError(pwInp, pwErr, 'Password is required.');
      valid = false;
    } else { setSuccess(pwInp, pwErr); }

    if (!valid) return;

    /* Show loader */
    const btnText   = loginSubmit.querySelector('.btn-text');
    const btnLoader = loginSubmit.querySelector('.btn-loader');
    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');
    loginSubmit.disabled = true;

    setTimeout(() => {
      const result = Auth.login({ email: emailInp.value, password: pwInp.value });
      btnText.classList.remove('hidden');
      btnLoader.classList.add('hidden');
      loginSubmit.disabled = false;

      if (result.ok) {
        close();
        window.Toast.show(`Welcome back, ${result.user.name}! 👋`, 'success');
        window.dispatchEvent(new CustomEvent('auth:changed', { detail: result.user }));
      } else {
        setError(emailInp, emailErr, '');
        setError(pwInp, pwErr, result.error);
      }
    }, 800);
  });

  /* ── Signup submit ── */
  signupForm?.addEventListener('submit', e => {
    e.preventDefault();
    const nameInp  = document.getElementById('signup-name');
    const emailInp = document.getElementById('signup-email');
    const pwInp    = document.getElementById('signup-password');
    const nameErr  = document.getElementById('signup-name-error');
    const emailErr = document.getElementById('signup-email-error');
    const pwErr    = document.getElementById('signup-password-error');
    let valid = true;

    if (nameInp.value.trim().length < 2) {
      setError(nameInp, nameErr, 'Name must be at least 2 characters.');
      valid = false;
    } else { setSuccess(nameInp, nameErr); }

    if (!validateEmail(emailInp.value)) {
      setError(emailInp, emailErr, 'Please enter a valid email address.');
      valid = false;
    } else { setSuccess(emailInp, emailErr); }

    if (pwInp.value.length < 8) {
      setError(pwInp, pwErr, 'Password must be at least 8 characters.');
      valid = false;
    } else { setSuccess(pwInp, pwErr); }

    if (!valid) return;

    const btnText   = signupSubmit.querySelector('.btn-text');
    const btnLoader = signupSubmit.querySelector('.btn-loader');
    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');
    signupSubmit.disabled = true;

    setTimeout(() => {
      const result = Auth.signup({
        name:     nameInp.value.trim(),
        email:    emailInp.value,
        password: pwInp.value,
      });
      btnText.classList.remove('hidden');
      btnLoader.classList.add('hidden');
      signupSubmit.disabled = false;

      if (result.ok) {
        close();
        window.Toast.show(`Account created! Welcome to Biblioverse, ${result.user.name} 🎉`, 'success');
        window.dispatchEvent(new CustomEvent('auth:changed', { detail: result.user }));
      } else {
        setError(emailInp, emailErr, result.error);
      }
    }, 900);
  });

  /* ── Flip buttons ── */
  switchToSignup?.addEventListener('click', () => flip('signup'));
  switchToLogin?.addEventListener('click',  () => flip('login'));

  /* ── Close handlers ── */
  closeBtn?.addEventListener('click', close);
  overlay?.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  return { open, close };
})();

/* expose globally */
window.AuthModal = AuthModal;
window.Auth      = Auth;
