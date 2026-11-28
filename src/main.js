(function () {
  const app = document.getElementById("app");

  app.innerHTML = `
    ${AppTopbar.render(getPage())}

    <main class="workspace">
      <div id="page-root"></div>
    </main>
  `;

  const pageRoot = document.getElementById("page-root");
  AppThemeCord.init();

  function getPage() {
    const page = location.hash.replace("#", "") || "home";
    return Object.hasOwn(AppPages, page) ? page : "home";
  }

  function mount(page) {
    const template = AppPages[page];
    pageRoot.innerHTML = template();
    if (AppServices[page]) AppServices[page]();
    AppTopbar.setActive(page);
  }

  function render() {
    mount(getPage());
  }

  document.addEventListener("click", event => {
    const routeElement = event.target.closest("[data-route]");
    const urlElement = event.target.closest("[data-url]");
    const copyElement = event.target.closest("[data-copy-target]");

    if (copyElement) {
      const target = document.getElementById(copyElement.dataset.copyTarget);
      if (target) AppCopy.text(target.textContent, copyElement);
      return;
    }

    if (routeElement) {
      const route = routeElement.dataset.route;
      if (route && location.hash !== `#${route}`) {
        location.hash = route;
      }
      return;
    }

    if (urlElement) {
      const url = urlElement.dataset.url;
      if (url) window.open(url, "_blank", "noopener,noreferrer");
    }
  });

  window.addEventListener("hashchange", render);
  render();
})();
