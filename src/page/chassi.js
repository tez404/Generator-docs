window.AppPages = window.AppPages || {};

window.AppPages.chassi = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="generator-layout">
    <div class="generator-card">
      <div class="field">
        <label for="vin-continent">Continente / região</label>
        <select id="vin-continent">
          <option value="">Selecione</option>
          <option value="north-america">América do Norte</option>
          <option value="central-america">América Central</option>
          <option value="caribbean">Caribe</option>
          <option value="south-america">América do Sul</option>
          <option value="europe">Europa</option>
          <option value="asia">Ásia</option>
          <option value="oceania">Oceania</option>
          <option value="middle-east">Oriente Médio</option>
        </select>
      </div>
      <div class="field">
        <label for="vin-category">Categoria do veículo</label>
        <select id="vin-category">
          <option value="">Selecione</option>
          <optgroup label="Passeio">
            <option>Automóvel</option><option>Hatch</option><option>Sedã</option><option>Coupé</option>
            <option>Conversível</option><option>SUV</option><option>Picape</option><option>Van</option><option>Minivan</option>
          </optgroup>
          <optgroup label="Duas, três e quatro rodas">
            <option>Motocicleta</option><option>Ciclomotor</option><option>Scooter</option><option>Triciclo</option><option>Quadriciclo</option>
          </optgroup>
          <optgroup label="Transporte coletivo">
            <option>Micro-ônibus</option><option>Ônibus</option>
          </optgroup>
          <optgroup label="Carga e implementos">
            <option>Caminhão leve</option><option>Caminhão médio</option><option>Caminhão pesado</option>
            <option>Cavalo mecânico</option><option>Reboque</option><option>Semirreboque</option>
          </optgroup>
          <optgroup label="Trabalho e especiais">
            <option>Motorhome</option><option>Máquina agrícola</option><option>Máquina de construção</option><option>Veículo especial</option>
          </optgroup>
        </select>
      </div>
      <div class="field vin-country-field is-hidden" id="vin-country-field">
        <label for="vin-country">País de origem</label>
        <select id="vin-country" disabled><option value="">Selecione região e categoria</option></select>
      </div>
      <div class="actions">
        <button id="generate-chassi" class="primary-action" disabled>Gerar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Resultado fictício</h2>
      <output id="generic-result" class="result-value">—</output>
      <p id="chassi-meta" aria-live="polite"></p>
      <div class="result-footer">
        <button type="button" id="copy-chassi" class="ghost-copy">Copiar</button>
      </div>
    </div>
  </div>
</section>`;
