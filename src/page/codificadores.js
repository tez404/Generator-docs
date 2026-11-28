window.AppPages = window.AppPages || {};

window.AppPages.codificadores = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="encoder-layout">
    <div class="generator-card">
      <textarea id="codec-input" class="codec-input" aria-label="Texto" placeholder="Texto"></textarea>
      <div class="field">
        <label for="codec-type">Codificação</label>
        <select id="codec-type">
          <option value="base64">Base64</option>
          <option value="base32">Base32</option>
          <option value="base58">Base58</option>
          <option value="ascii85">ASCII85 / Base85</option>
          <option value="url">URL encode</option>
          <option value="hex">Hexadecimal</option>
          <option value="binary">Binário</option>
          <option value="rot13">ROT13</option>
          <option value="rot47">ROT47</option>
          <option value="atbash">Atbash</option>
          <option value="morse">Morse</option>
          <option value="sha256">SHA-256</option>
          <option value="sha512">SHA-512</option>
        </select>
      </div>
      <div class="actions paired-actions">
        <button id="codec-run" class="primary-action">Codificar</button>
        <button id="codec-clear" class="secondary-action">Limpar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Resultado</h2>
      <pre id="codec-result" class="codec-output">—</pre>
      <div class="result-footer">
        <button type="button" class="ghost-copy" data-copy-target="codec-result">Copiar</button>
      </div>
    </div>
  </div>
</section>`;
