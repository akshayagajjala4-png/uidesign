/* ============================================
   TASK 2 — AUTH.JS
   - Form Validation
   - Show/Hide Password
   - Password Strength Checker
   - AJAX Email Check (dummy)
   - Loading States
   - Step Progress
============================================ */

// ====== SHOW / HIDE PASSWORD ======
function togglePass(inputId, btn) {
  const input = document.getElementById(inputId);
  const icon  = btn.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.replace('fa-eye', 'fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.replace('fa-eye-slash', 'fa-eye');
  }
}

// ====== SHOW / CLEAR FIELD ERRORS ======
function showError(input, errId, msg) {
  input.classList.add('is-invalid');
  input.classList.remove('is-valid');
  const errEl = document.getElementById(errId);
  if (errEl) errEl.textContent = msg;
  // Shake animation
  input.style.animation = 'shake 0.4s ease';
  setTimeout(() => input.style.animation = '', 400);
}

function clearError(input, errId) {
  input.classList.remove('is-invalid');
  input.classList.add('is-valid');
  const errEl = document.getElementById(errId);
  if (errEl) errEl.textContent = '';
  // Show checkmark in status
  const status = input.parentElement.querySelector('.input-status');
  if (status) {
    status.innerHTML = '<i class="fas fa-check-circle" style="color:#00c896"></i>';
  }
}

// ====== LOADING STATE ======
function setLoading(btn, loading) {
  const text    = btn.querySelector('.btn-text');
  const spinner = btn.querySelector('.btn-spinner');
  const arrow   = btn.querySelector('.btn-arrow');
  btn.disabled  = loading;
  if (loading) {
    text && (text.textContent = 'Please wait...');
    spinner && spinner.classList.remove('d-none');
    arrow   && (arrow.style.display = 'none');
  } else {
    text && (text.textContent = btn.id === 'loginBtn' ? 'Sign In' : 'Create Account');
    spinner && spinner.classList.add('d-none');
    arrow   && (arrow.style.display = '');
  }
}

// ====== AJAX STATUS MESSAGE ======
function showAjaxStatus(type, msg) {
  const el = document.getElementById('ajaxStatus');
  if (!el) return;
  el.className = 'ajax-status ' + type;
  el.textContent = msg;
  el.classList.remove('d-none');
  setTimeout(() => el.classList.add('d-none'), 5000);
}

// ====== AJAX — CHECK IF EMAIL EXISTS (Dummy Simulation) ======
async function checkUserExists(email) {
  // Simulates AJAX call to PHP backend
  // In real app: fetch('check_email.php?email=' + email)
  return new Promise(resolve => setTimeout(() => resolve(false), 600));
}

async function checkEmailExists(email) {
  const msg = document.getElementById('emailCheckMsg');
  if (!msg) return;
  msg.textContent = '⏳ Checking availability...';
  msg.className = 'ajax-check-msg';

  // Dummy: pretend "test@test.com" already exists
  await new Promise(r => setTimeout(r, 800));
  const dummyTaken = ['test@test.com', 'admin@admin.com', 'user@user.com'];

  if (dummyTaken.includes(email.toLowerCase())) {
    msg.textContent = '❌ This email is already registered.';
    msg.className = 'ajax-check-msg exists';
  } else {
    msg.textContent = '✅ Email is available!';
    msg.className = 'ajax-check-msg free';
  }
}

// ====== PASSWORD STRENGTH CHECKER ======
function checkPasswordStrength(password) {
  const fill  = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');
  if (!fill || !label) return;

  let score = 0;
  if (password.length >= 8)             score++;
  if (/[A-Z]/.test(password))           score++;
  if (/[0-9]/.test(password))           score++;
  if (/[^A-Za-z0-9]/.test(password))   score++;
  if (password.length >= 12)            score++;

  const levels = [
    { w: '0%',   color: 'transparent', label: 'Enter password' },
    { w: '25%',  color: '#ff6584',     label: '😟 Weak' },
    { w: '50%',  color: '#ffc107',     label: '🙂 Fair' },
    { w: '75%',  color: '#00d4ff',     label: '😊 Good' },
    { w: '100%', color: '#00c896',     label: '💪 Strong' },
  ];

  const level = levels[Math.min(score, 4)];
  fill.style.width      = level.w;
  fill.style.background = level.color;
  label.textContent     = level.label;
  label.style.color     = level.color;
}

// ====== STEP PROGRESS DOTS ======
function updateSteps(filled) {
  const dots = ['step1Dot','step2Dot','step3Dot'];
  dots.forEach((id, i) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (filled > i + 1) {
      el.className = 'step done';
      el.innerHTML = '<i class="fas fa-check" style="font-size:11px"></i>';
    } else if (filled === i + 1 || (i === 0 && filled >= 1)) {
      el.className = 'step active';
      el.innerHTML = '<span>' + (i+1) + '</span>';
    } else {
      el.className = 'step';
      el.innerHTML = '<span>' + (i+1) + '</span>';
    }
    // Step lines
    const lines = document.querySelectorAll('.step-line');
    lines.forEach((line, li) => {
      line.classList.toggle('done', filled > li + 1);
    });
  });
}

// ====== SOCIAL LOGIN (Dummy) ======
function socialLogin(provider) {
  showAjaxStatus('success', `⏳ Connecting to ${provider}...`);
  setTimeout(() => {
    showAjaxStatus('success', `✅ ${provider} login successful! Redirecting...`);
  }, 1500);
}

// ====== SHAKE KEYFRAMES (injected) ======
const style = document.createElement('style');
style.textContent = `
@keyframes shake {
  0%,100%{transform:translateX(0)}
  20%{transform:translateX(-8px)}
  40%{transform:translateX(8px)}
  60%{transform:translateX(-5px)}
  80%{transform:translateX(5px)}
}`;
document.head.appendChild(style);

// ====== REAL-TIME LIVE VALIDATION ======
document.addEventListener('DOMContentLoaded', () => {
  // Highlight active input
  document.querySelectorAll('.auth-input').forEach(input => {
    input.addEventListener('focus', () => {
      input.closest('.input-wrapper').style.transform = 'scale(1.01)';
    });
    input.addEventListener('blur', () => {
      input.closest('.input-wrapper').style.transform = '';
    });
  });
});
