window.AppPages = window.AppPages || {};

window.AppPages.cpf = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="generator-layout">
    <div class="generator-card">
      <div class="field">
        <label for="cpf-state">Região fiscal (opcional)</label>
        <select id="cpf-state"><option value="">Aleatório</option>${AppLocation.stateOptions()}</select>
      </div>
      <div class="field checkbox-field">
        <label><input type="checkbox" id="cpf-mask" checked><span>Com pontuação</span></label>
      </div>
      <div class="actions">
        <button id="generate-cpf" class="primary-action">Gerar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Resultado fictício</h2>
      <output id="cpf-result" class="result-value">000.000.000-00</output>
      <div class="result-footer">
        <button type="button" id="copy-cpf" class="ghost-copy">Copiar</button>
      </div>
    </div>
  </div>
</section>`;
