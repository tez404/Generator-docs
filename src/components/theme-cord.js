window.AppThemeCord = {
  init() {
    if (localStorage.getItem('generator-theme') === 'light') document.documentElement.classList.add('theme-light');
    else document.documentElement.classList.remove('theme-light');
    AppTopbar.initThemeButton();
    AppTopbar.initSidebarResizer();
    AppTopbar.initDrawer();
  }
};
