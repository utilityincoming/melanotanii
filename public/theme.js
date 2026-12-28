(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch { /* Storage may be disabled. */ }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme');
    const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    const colors = [...document.querySelectorAll('meta[name="theme-color"]')];
    const sync = () => {
      button.setAttribute('aria-pressed', String(dark()));
      colors.forEach((meta, i) => {
        meta.media = i === Number(dark()) ? 'all' : 'not all';
      });
    };
    button.addEventListener('click', () => {
      root.dataset.theme = dark() ? 'light' : 'dark';
      sync();
      try { localStorage.setItem('theme', root.dataset.theme); } catch { /* Session only. */ }
    });
    system.addEventListener('change', sync);
    sync();
    button.hidden = false;
  });
})();
