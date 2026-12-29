(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const button = document.getElementById('theme');
  const colors = document.querySelectorAll('meta[name="theme-color"]');
  const next = { system: 'light', light: 'dark', dark: 'system' };
  let mode = root.dataset.theme || 'system';
  const dark = () => mode === 'system' ? system.matches : mode === 'dark';

  function sync() {
    const active = dark() ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(dark()));
    button.setAttribute('aria-label', `Switch to ${next[mode]} mode`);
    colors.forEach(meta => {
      meta.media = meta.dataset.scheme === active ? 'all' : 'not all';
    });
  }

  button.addEventListener('click', () => {
    mode = next[mode];
    if (mode === 'system') delete root.dataset.theme;
    else root.dataset.theme = mode;
    sync();
    try {
      if (mode === 'system') localStorage.removeItem('theme');
      else localStorage.setItem('theme', mode);
    } catch { /* Session only. */ }
  });
  system.addEventListener('change', sync);
  sync();
  button.hidden = false;
})();
