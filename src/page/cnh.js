window.AppPages = window.AppPages || {};

window.AppPages.cnh = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="generator-layout">
    <div class="generator-card">
      <div class="field">
        <label for="cnh-state">Estado emissor</label>
        <select id="cnh-state">${AppLocation.stateOptions('SP')}</select>
      </div>
      <div class="field">
        <label for="cnh-cat">Categoria</label>
        <select id="cnh-cat">
          <option value="ACC">ACC — ciclomotor</option>
          <option value="A">A — moto</option>
          <option value="B" selected>B — carro</option>
          <option value="AB">AB — moto + carro</option>
          <option value="C">C — caminhão</option>
          <option value="D">D — ônibus / passageiros</option>
          <option value="E">E — veículos articulados</option>
        </select>
      </div>
      <div class="actions">
        <button id="generate-cnh" class="primary-action">Gerar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Resultado fictício</h2>
      <output id="generic-result" class="result-value">—</output>
      <p id="cnh-meta" aria-live="polite"></p>
      <div class="result-footer">
        <button type="button" id="copy-cnh" class="ghost-copy">Copiar</button>
      </div>
    </div>
  </div>
</section>`;
