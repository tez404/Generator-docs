window.AppPages = window.AppPages || {};

window.AppPages.decodificador = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="encoder-layout">
    <div class="generator-card">
      <textarea id="decode-input" class="codec-input" aria-label="Texto codificado" placeholder="Texto codificado"></textarea>
      <div class="actions paired-actions">
        <button id="decode-run" class="primary-action">Decodificar</button>
        <button id="decode-clear" class="secondary-action">Limpar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Resultado</h2>
      <p id="decode-kind" class="decode-kind" aria-live="polite"></p>
      <pre id="decode-result" class="codec-output">—</pre>
      <div id="decode-alternatives" class="decode-alternatives"></div>
      <div class="result-footer">
        <span id="decode-status" aria-live="polite"></span>
        <button type="button" class="ghost-copy" data-copy-target="decode-result">Copiar</button>
      </div>
    </div>
  </div>
</section>`;
