const themeToggle = document.querySelector('.theme-toggle');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let savedTheme;

function updateThemeToggle() {
  themeToggle.setAttribute('aria-pressed', String(savedTheme ? savedTheme === 'dark' : systemTheme.matches));
}

try {
  const storedTheme = localStorage.getItem('portfolio-theme');
  if (storedTheme === 'light' || storedTheme === 'dark') {
    savedTheme = storedTheme;
    document.documentElement.dataset.theme = savedTheme;
  }
} catch {
  // The switch still works for this visit when browser storage is unavailable.
}

updateThemeToggle();
themeToggle.hidden = false;

systemTheme.addEventListener('change', updateThemeToggle);
themeToggle.addEventListener('click', () => {
  savedTheme = themeToggle.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  document.documentElement.dataset.theme = savedTheme;
  updateThemeToggle();
  try {
    localStorage.setItem('portfolio-theme', savedTheme);
  } catch {
    // Keep the active choice until this page closes.
  }
});
