const bodyElement = document.body;
const currentThemeLabel = document.getElementById('currentThemeLabel');
const themeButtons = document.querySelectorAll('button[data-select-theme]');

function applyTheme(themeName) {
  bodyElement.setAttribute('class', `theme-${themeName}`); 
  bodyElement.setAttribute('data-theme', themeName);
  currentThemeLabel.textContent = bodyElement.getAttribute('data-theme');
}
themeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedTheme = button.getAttribute('data-select-theme');
    applyTheme(selectedTheme);
  });
});