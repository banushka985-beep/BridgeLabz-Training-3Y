const accountForm = document.getElementById('accountForm');
const fullNameInput = document.getElementById('fullName');
const userEmailInput = document.getElementById('userEmail');
const userPasswordInput = document.getElementById('userPassword');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const successMessage = document.getElementById('successMessage');

function validateName() {
  if (fullNameInput.value.trim() === '') {
    nameError.textContent = 'Name is required.';
    return false;
  }
  nameError.textContent = '';
  return true;
}

function validateEmail() {
  const emailVal = userEmailInput.value.trim();
  if (emailVal === '' || !emailVal.includes('@')) {
    emailError.textContent = 'Valid email containing "@" is required.';
    return false;
  }
  emailError.textContent = '';
  return true;
}

function validatePassword() {
  if (userPasswordInput.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
    return false;
  }
  passwordError.textContent = '';
  return true;
}

fullNameInput.addEventListener('input', () => {
  if (nameError.textContent) validateName();
});

userEmailInput.addEventListener('input', () => {
  if (emailError.textContent) validateEmail();
});

userPasswordInput.addEventListener('input', () => {
  if (passwordError.textContent) validatePassword();
});

accountForm.addEventListener('submit', (event) => {
  event.preventDefault();
  successMessage.textContent = '';

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (isNameValid && isEmailValid && isPasswordValid) {
    successMessage.textContent = 'Form Submitted Successfully';
    accountForm.reset();
  }
});