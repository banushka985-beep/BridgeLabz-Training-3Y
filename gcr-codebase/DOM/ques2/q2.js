const MAX_CHARS = 100;
const messageInput = document.getElementById('messageInput');
const charCounter = document.getElementById('charCounter');
const resetBtn = document.getElementById('resetBtn');

function updateCounter() {
  const currentLength = messageInput.value.length;
  const remaining = MAX_CHARS - currentLength;
  charCounter.textContent = `Remaining: ${remaining}`;
  charCounter.classList.remove('warning-yellow', 'warning-red');

  if (remaining === 0) {
    charCounter.classList.add('warning-red');
  } else if (remaining <= 20) {
    charCounter.classList.add('warning-yellow');
  }
}

messageInput.addEventListener('keydown', (event) => {
  const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Tab'];
  const isAtLimit = messageInput.value.length >= MAX_CHARS;
  const hasSelection = messageInput.selectionStart !== messageInput.selectionEnd;

  if (isAtLimit && !allowedKeys.includes(event.key) && !event.ctrlKey && !event.metaKey && !hasSelection) {
    event.preventDefault();
  }
});

messageInput.addEventListener('paste', (event) => {
  const pasteText = (event.clipboardData || window.clipboardData).getData('text');
  const currentLength = messageInput.value.length;
  if (currentLength + pasteText.length > MAX_CHARS) {
    event.preventDefault();
    const allowedLength = MAX_CHARS - currentLength;
    messageInput.value += pasteText.slice(0, allowedLength);
    updateCounter();
  }
});

messageInput.addEventListener('input', updateCounter);

resetBtn.addEventListener('click', () => {
  messageInput.value = '';
  updateCounter();
  messageInput.focus();
});