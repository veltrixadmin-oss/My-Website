(function () {
  const STORAGE_KEY = "veltrix-theme";
  const VALID_THEMES = ["navy", "light", "dark", "ocean"];

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && VALID_THEMES.includes(saved)) return saved;
    } catch (_) {}
    return "light";
  }

  document.documentElement.setAttribute("data-theme", getPreferredTheme());

  window.THEME_CONFIG = {
    storageKey: STORAGE_KEY,
    validThemes: VALID_THEMES,
    getPreferredTheme,
  };
})();