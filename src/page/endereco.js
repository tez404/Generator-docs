window.AppPages = window.AppPages || {};

window.AppPages.endereco = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="generator-layout">
    <div class="generator-card">
      <div class="field">
        <label for="address-state">Estado</label>
        <select id="address-state">${AppLocation.stateOptions('SP')}</select>
      </div>
      <div class="field">
        <label for="address-city">Cidade</label>
        <select id="address-city"><option value="">Selecione...</option></select>
      </div>
      <div class="field">
        <label for="address-choice">Endereço</label>
        <div class="inline-control">
          <select id="address-choice"><option value="">Carregue os endereços da cidade</option></select>
          <button id="address-load" class="mini-action" type="button">Carregar</button>
        </div>
      </div>
      <div class="field checkbox-field">
        <label><input type="checkbox" id="address-random" checked><span>Endereço aleatório</span></label>
      </div>
      <div class="actions">
        <button id="generate-endereco" class="primary-action">Gerar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Resultado</h2>
      <output id="generic-result" class="result-value">—</output>
      <p id="endereco-meta" aria-live="polite"></p>
      <div class="result-footer">
        <button type="button" id="copy-endereco" class="ghost-copy">Copiar</button>
      </div>
    </div>
  </div>
</section>`;
