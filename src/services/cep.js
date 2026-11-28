window.AppServices = window.AppServices || {};

window.AppServices.cep = async function () {
  const state = document.getElementById('cep-state');
  const city = document.getElementById('cep-city');
  const street = document.getElementById('cep-street-select');
  const load = document.getElementById('cep-load-streets');
  const random = document.getElementById('cep-random');
  const search = document.getElementById('search-cep');
  const copy = document.getElementById('copy-cep');
  const result = document.getElementById('cep-result');
  const address = document.getElementById('cep-address-result');
  const status = document.getElementById('cep-status');
  let items = [];

  function reset() {
    items = [];
    street.innerHTML = '<option value="">Carregue as ruas</option>';
    result.textContent = '—';
    address.textContent = '';
    status.textContent = '';
  }

  async function loadCities() {
    reset();
    city.innerHTML = '<option value="">Carregando...</option>';
    const cities = await AppLocation.getCities(state.value);
    city.innerHTML = '<option value="">Selecione a cidade</option>' +
      cities.map(name => `<option value="${name.replace(/"/g, '&quot;')}">${name}</option>`).join('');
  }

  function show(item) {
    result.textContent = item.cep || '—';
    address.textContent = [item.logradouro, item.bairro, `${item.localidade}/${item.uf}`].filter(Boolean).join(' — ');
    status.textContent = '';
  }

  async function loadStreets() {
    if (!state.value || !city.value) {
      status.textContent = 'Selecione estado e cidade.';
      return;
    }
    load.disabled = true;
    street.disabled = true;
    search.disabled = true;
    status.textContent = 'Consultando…';
    street.innerHTML = '<option value="">Carregando...</option>';
    try {
      items = await AppAddress.loadAvailable(state.value, city.value, { force: true });
      const placeholder = items.length ? 'Selecione uma rua' : '—';
      street.innerHTML = `<option value="">${placeholder}</option>` +
        items.map((item, index) => `<option value="${index}">${AppAddress.label(item)}</option>`).join('');
      status.textContent = items.length ? '' : 'Nenhuma rua encontrada.';
    } finally {
      load.disabled = false;
      street.disabled = false;
      search.disabled = false;
    }
  }

  state.onchange = loadCities;
  city.onchange = reset;
  load.onclick = loadStreets;
  search.onclick = async () => {
    if (!items.length) await loadStreets();
    if (!items.length) return;
    const index = random.checked ? Math.floor(Math.random() * items.length) : street.value;
    if (index === '') {
      status.textContent = 'Selecione uma rua ou use a opção aleatória.';
      return;
    }
    show(items[index]);
  };
  street.onchange = () => {
    if (street.value === '') return;
    random.checked = false;
    show(items[street.value]);
  };
  copy.onclick = () => result.textContent !== '—' && AppCopy.text(result.textContent, copy);
  result.onclick = copy.onclick;
  await loadCities();
};
