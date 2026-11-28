window.AppPages = window.AppPages || {};

window.AppPages.cnpj = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="generator-layout">
    <div class="generator-card">
      <div class="field">
        <label id="cnpj-type-label">Formato</label>
        <div class="option-tabs" role="group" aria-labelledby="cnpj-type-label">
          <button type="button" class="option-tab active" data-cnpj-type="numeric" aria-pressed="true">Numérico</button>
          <button type="button" class="option-tab" data-cnpj-type="alpha" aria-pressed="false">Alfanumérico</button>
        </div>
      </div>
      <div class="field checkbox-field">
        <label><input type="checkbox" id="cnpj-mask" checked><span>Com pontuação</span></label>
      </div>
      <div class="actions">
        <button id="generate-cnpj" class="primary-action">Gerar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Resultado fictício</h2>
      <output id="cnpj-result" class="result-value">00.000.000/0000-00</output>
      <div class="result-footer">
        <button type="button" id="copy-cnpj" class="ghost-copy">Copiar</button>
      </div>
    </div>
  </div>
</section>`;
