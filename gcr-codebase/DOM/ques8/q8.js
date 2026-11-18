const customDropdown = document.getElementById('customDropdown');
const dropdownBtn = document.getElementById('dropdownBtn');
const selectedText = document.getElementById('selectedText');
const dropdownMenu = document.getElementById('dropdownMenu');

dropdownBtn.addEventListener('click', () => {
  dropdownMenu.classList.toggle('show');
});

dropdownMenu.addEventListener('click', (event) => {
  if (event.target.tagName === 'LI') {
    selectedText.textContent = event.target.textContent;
    dropdownMenu.classList.remove('show');
  }
});

document.addEventListener('click', (event) => {
  if (!customDropdown.contains(event.target)) {
    dropdownMenu.classList.remove('show');
  }
}, true);