window.AppPages = window.AppPages || {};

window.AppPages.cep = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="generator-layout">
    <div class="generator-card">
      <div class="field">
        <label for="cep-state">Estado</label>
        <select id="cep-state">${AppLocation.stateOptions('SP')}</select>
      </div>
      <div class="field">
        <label for="cep-city">Cidade</label>
        <select id="cep-city"><option value="">Selecione um estado</option></select>
      </div>
      <div class="field">
        <label for="cep-street-select">Rua</label>
        <div class="inline-control">
          <select id="cep-street-select"><option value="">Carregue as ruas da cidade</option></select>
          <button id="cep-load-streets" class="mini-action" type="button">Carregar ruas</button>
        </div>
      </div>
      <div class="field checkbox-field">
        <label><input type="checkbox" id="cep-random" checked><span>Rua aleatória</span></label>
      </div>
      <div class="actions">
        <button id="search-cep" class="primary-action">Consultar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Resultado</h2>
      <output id="cep-result" class="result-value">—</output>
      <p id="cep-address-result" aria-live="polite"></p>
      <div class="result-footer">
        <span id="cep-status" aria-live="polite"></span>
        <button type="button" id="copy-cep" class="ghost-copy">Copiar</button>
      </div>
    </div>
  </div>
</section>`;
