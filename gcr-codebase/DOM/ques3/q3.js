const steps = [
  document.getElementById('step1'),
  document.getElementById('step2'),
  document.getElementById('step3')
];

const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

const multiStepForm = document.getElementById('multiStepForm');
const summaryBox = document.getElementById('summary');

// Helper to switch visible step
function showStep(stepIndex) {
  steps.forEach((step, index) => {
    step.classList.toggle('active', index === stepIndex);
  });
}

// Validation functions for each step
function validateStep1() {
  if (nameInput.value.trim().length < 2) {
    nameError.textContent = 'Please enter a valid name (at least 2 characters).';
    return false;
  }
  nameError.textContent = '';
  return true;
}

function validateStep2() {
  const emailValue = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailValue)) {
    emailError.textContent = 'Please enter a valid email address.';
    return false;
  }
  emailError.textContent = '';
  return true;
}

function validateStep3() {
  if (passwordInput.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters long.';
    return false;
  }
  passwordError.textContent = '';
  return true;
}

document.getElementById('next1').addEventListener('click', () => {
  if (validateStep1()) showStep(1);
});

document.getElementById('back2').addEventListener('click', () => showStep(0));

document.getElementById('next2').addEventListener('click', () => {
  if (validateStep2()) showStep(2);
});

document.getElementById('back3').addEventListener('click', () => showStep(1));

multiStepForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (validateStep3()) {
    multiStepForm.style.display = 'none';
    summaryBox.style.display = 'block';
    summaryBox.innerHTML = `
      <h3>Registration Summary</h3>
      <p><strong>Name:</strong> ${nameInput.value.trim()}</p>
      <p><strong>Email:</strong> ${emailInput.value.trim()}</p>
      <p><strong>Password:</strong> ${'*'.repeat(passwordInput.value.length)}</p>
    `;
  }
});