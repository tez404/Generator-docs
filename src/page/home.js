window.AppPages = window.AppPages || {};

window.AppPages.home = () => `
  <section class="home-page" aria-labelledby="appbar-page">
    ${AppTopbar.tools.map(([route, label, icon]) => `
      <button type="button" data-route="${route}" class="tool-link">
        <span class="nav-icon" aria-hidden="true">${AppIcons[icon]}</span>
        <span>${label}</span>
      </button>`).join('')}
  </section>`;
