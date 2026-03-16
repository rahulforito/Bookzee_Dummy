export function initTheme() {
  const root = document.documentElement;
  const ATTR_NAME = 'data-theme';
  const STORAGE_KEY = 'bookzee-theme';
  
  // Get preferred theme
  const getPreferredTheme = () => {
    const storedTheme = localStorage.getItem(STORAGE_KEY);
    if (storedTheme) {
      return storedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const setTheme = (theme) => {
    root.setAttribute(ATTR_NAME, theme);
    localStorage.setItem(STORAGE_KEY, theme);
    updateToggleButtons(theme);
  };

  const toggleTheme = () => {
    const currentTheme = root.getAttribute(ATTR_NAME);
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  const updateToggleButtons = (theme) => {
    const buttons = document.querySelectorAll('.theme-toggle');
    buttons.forEach(btn => {
      const isDark = theme === 'dark';
      // simple icons - sun on dark mode, moon on light mode
      btn.innerHTML = isDark ? 
        `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>` : 
        `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    });
  };

  // Initialize
  const initialTheme = getPreferredTheme();
  setTheme(initialTheme);

  // Attach listeners to any buttons globally
  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('.theme-toggle');
    if (toggleBtn) {
      toggleTheme();
    }
  });

  // Listen for system preference changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });
}
