window.AppPages = window.AppPages || {};

window.AppPages.empresa = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="generator-layout">
    <div class="generator-card">
      <div class="field">
        <label for="company-state">Estado</label>
        <select id="company-state">${AppLocation.stateOptions('SP')}</select>
      </div>
      <div class="field">
        <label for="company-city">Cidade</label>
        <select id="company-city"><option value="">Carregando...</option></select>
      </div>
      <div class="field">
        <label for="company-sector">Setor</label>
        <select id="company-sector">
          <option value="tech">Tecnologia</option>
          <option value="retail">Varejo</option>
          <option value="services">Serviços</option>
          <option value="industry">Indústria</option>
          <option value="health">Saúde</option>
          <option value="education">Educação</option>
          <option value="transport">Transporte e logística</option>
          <option value="construction">Construção</option>
          <option value="food">Alimentação</option>
          <option value="finance">Serviços financeiros</option>
        </select>
      </div>
      <div class="actions">
        <button id="generate-empresa" class="primary-action">Gerar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Perfil fictício</h2>
      <div class="profile-fields company-profile-fields">
        <div class="profile-field profile-wide"><small>Razão social</small><strong id="company-legal-name">—</strong></div>
        <div class="profile-field"><small>Nome fantasia</small><strong id="company-trade-name">—</strong></div>
        <div class="profile-field"><small>CNPJ</small><strong id="company-cnpj">—</strong></div>
        <div class="profile-field"><small>Situação</small><strong id="company-status">—</strong></div>
        <div class="profile-field"><small>Abertura</small><strong id="company-opened">—</strong></div>
        <div class="profile-field"><small>Natureza jurídica</small><strong id="company-legal-nature">—</strong></div>
        <div class="profile-field"><small>Atividade principal</small><strong id="company-activity">—</strong></div>
        <div class="profile-field"><small>Capital social</small><strong id="company-capital">—</strong></div>
        <div class="profile-field"><small>Inscrição estadual</small><strong id="company-state-registration">—</strong></div>
        <div class="profile-field"><small>Telefone</small><strong id="company-phone">—</strong></div>
        <div class="profile-field profile-wide"><small>E-mail</small><strong id="company-email">—</strong></div>
        <div class="profile-field profile-wide"><small>Endereço + CEP</small><strong id="company-address">—</strong></div>
      </div>
      <p id="empresa-meta" aria-live="polite"></p>
      <div class="result-footer">
        <button type="button" id="copy-empresa" class="ghost-copy">Copiar tudo</button>
      </div>
    </div>
  </div>
</section>`;
