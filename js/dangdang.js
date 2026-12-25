(function () {
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  var label = document.querySelector('.theme-label');
  var menu = document.querySelector('.mobile-menu');
  var saved = localStorage.getItem('dangdang-theme');

  if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    root.dataset.theme = 'dark';
  }

  function syncLabel() {
    if (label) label.textContent = root.dataset.theme === 'dark' ? '浅色模式' : '深色模式';
  }

  syncLabel();

  if (toggle) {
    toggle.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('dangdang-theme', root.dataset.theme);
      syncLabel();
    });
  }

  if (menu) {
    menu.addEventListener('click', function () {
      document.body.classList.toggle('menu-open');
    });
  }
})();
