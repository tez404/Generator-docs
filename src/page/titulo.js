window.AppPages = window.AppPages || {};

window.AppPages.titulo = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="generator-layout">
    <div class="generator-card">
      <div class="field">
        <label for="titulo-state">Estado</label>
        <select id="titulo-state">${AppLocation.stateOptions('SP')}</select>
      </div>
      <div class="field">
        <label for="titulo-zone">Zona</label>
        <select id="titulo-zone">
          <option value="random">Aleatória</option>
          <option value="capital">Capital</option>
          <option value="interior">Interior</option>
        </select>
      </div>
      <div class="actions">
        <button id="generate-titulo" class="primary-action">Gerar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Resultado fictício</h2>
      <output id="generic-result" class="result-value">—</output>
      <p id="titulo-meta" aria-live="polite"></p>
      <div class="result-footer">
        <button type="button" id="copy-titulo" class="ghost-copy">Copiar</button>
      </div>
    </div>
  </div>
</section>`;
