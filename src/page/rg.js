window.AppPages = window.AppPages || {};

window.AppPages.rg = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="generator-layout">
    <div class="generator-card">
      <div class="field">
        <label for="rg-state">Estado</label>
        <select id="rg-state">${AppLocation.stateOptions('SP')}</select>
      </div>
      <div class="field checkbox-field">
        <label><input type="checkbox" id="rg-mask" checked><span>Com pontuação</span></label>
      </div>
      <div class="actions">
        <button id="generate-rg" class="primary-action">Gerar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Resultado fictício</h2>
      <output id="rg-result" class="result-value">00.000.000-0</output>
      <p id="rg-meta" aria-live="polite"></p>
      <div class="result-footer">
        <button type="button" id="copy-rg" class="ghost-copy">Copiar</button>
      </div>
    </div>
  </div>
</section>`;
