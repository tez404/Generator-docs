window.AppPages = window.AppPages || {};

window.AppPages.pessoa = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="generator-layout">
    <div class="generator-card">
      <div class="field">
        <label for="person-state">Estado</label>
        <select id="person-state">${AppLocation.stateOptions('SP')}</select>
      </div>
      <div class="field">
        <label for="person-city">Cidade</label>
        <select id="person-city"><option value="">Carregando...</option></select>
      </div>
      <div class="actions">
        <button id="generate-pessoa" class="primary-action">Gerar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Perfil fictício</h2>
      <div id="person-fields" class="profile-fields">
        <div class="profile-field"><small>Nome</small><strong id="person-name">—</strong></div>
        <div class="profile-field"><small>Número</small><strong id="person-phone">—</strong></div>
        <div class="profile-field"><small>CPF</small><strong id="person-cpf">—</strong></div>
        <div class="profile-field"><small>RG</small><strong id="person-rg">—</strong></div>
        <div class="profile-field"><small>Título eleitoral</small><strong id="person-title">—</strong></div>
        <div class="profile-field"><small>Idade</small><strong id="person-age-result">—</strong></div>
        <div class="profile-field"><small>Nascimento</small><strong id="person-birth">—</strong></div>
        <div class="profile-field profile-wide"><small>Endereço + CEP</small><strong id="person-address">—</strong></div>
      </div>
      <p id="pessoa-meta" aria-live="polite"></p>
      <div class="result-footer">
        <button type="button" id="copy-pessoa" class="ghost-copy">Copiar tudo</button>
      </div>
    </div>
  </div>
</section>`;
