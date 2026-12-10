/*
 * Busca dentro do resumo (como o Ctrl+F do PDF).
 * Inclua em cada resumo HTML:  <script src="../assets/resumo-busca.js" defer></script>
 * Procura no conteúdo de .doc, sem diferenciar maiúsculas nem acentos, marca os resultados
 * e navega entre eles (Enter / Shift+Enter, setas da barra). Esc limpa. Não aparece na impressão.
 */
(function () {
  var doc = document.querySelector('.doc');
  var wrap = document.querySelector('.resumo-wrap');
  if (!doc || !wrap) return;

  var css = document.createElement('style');
  css.textContent =
    '.busca{position:sticky;top:58px;z-index:15;display:flex;align-items:center;gap:6px;margin:0 0 12px;padding:8px;' +
    'background:var(--surface,#fff);border:1px solid var(--line,#dfe2dc);border-radius:12px;box-shadow:0 4px 14px rgba(15,23,42,.08)}' +
    '.busca .lupa{flex:0 0 auto;width:18px;height:18px;margin-left:4px;color:var(--muted,#626a72)}' +
    '.busca input{flex:1 1 auto;min-width:0;height:36px;border:0;background:transparent;font:inherit;font-size:15px;color:var(--fg,#1b1f23);outline:none}' +
    '.busca input::-webkit-search-cancel-button{-webkit-appearance:none;display:none}' +
    '.busca .cont{flex:0 0 auto;font-size:12.5px;font-weight:650;color:var(--muted,#626a72);min-width:44px;text-align:right}' +
    '.busca button{flex:0 0 auto;width:34px;height:34px;border-radius:8px;border:1px solid var(--line,#dfe2dc);background:var(--surface,#fff);' +
    'color:var(--fg,#1b1f23);font:inherit;font-size:15px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}' +
    '.busca button:disabled{opacity:.4;cursor:default}' +
    'mark.busca-hit{background:#fde68a;color:inherit;border-radius:2px;padding:0 1px}' +
    'mark.busca-hit.atual{background:#f59e0b;color:#111;box-shadow:0 0 0 2px #f59e0b}' +
    '@media (max-width:640px){.busca{top:52px}}' +
    '@media print{.busca{display:none!important}mark.busca-hit{background:none!important;box-shadow:none!important}}';
  document.head.appendChild(css);

  var bar = document.createElement('div');
  bar.className = 'busca';
  bar.setAttribute('role', 'search');
  bar.innerHTML =
    '<svg class="lupa" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
    '<input type="search" placeholder="Pesquisar no resumo" aria-label="Pesquisar no resumo" autocomplete="off" enterkeyhint="search">' +
    '<span class="cont" aria-live="polite"></span>' +
    '<button type="button" data-dir="-1" aria-label="Resultado anterior" disabled>↑</button>' +
    '<button type="button" data-dir="1" aria-label="Próximo resultado" disabled>↓</button>' +
    '<button type="button" data-limpar aria-label="Limpar pesquisa" disabled>✕</button>';
  wrap.insertBefore(bar, wrap.firstChild);

  var input = bar.querySelector('input'), cont = bar.querySelector('.cont');
  var bAnt = bar.querySelector('[data-dir="-1"]'), bProx = bar.querySelector('[data-dir="1"]'), bLimpar = bar.querySelector('[data-limpar]');
  var hits = [], atual = -1, timer;

  // normaliza caractere a caractere (mantém as posições): sem acento e em minúsculas
  function norm(s) {
    var r = '';
    for (var i = 0; i < s.length; i++) {
      var c = s[i].normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
      r += c.length === 1 ? c : s[i].toLowerCase();
    }
    return r;
  }

  function limpar() {
    hits.forEach(function (m) {
      var p = m.parentNode; if (!p) return;
      p.replaceChild(document.createTextNode(m.textContent), m);
      p.normalize();
    });
    hits = []; atual = -1;
  }

  function buscar(q) {
    limpar();
    var alvo = norm(q.trim());
    if (alvo.length < 2) { atualiza(); return; }
    var walker = document.createTreeWalker(doc, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!n.nodeValue.trim() || !p || /^(SCRIPT|STYLE)$/.test(p.nodeName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nos = [], n;
    while ((n = walker.nextNode())) nos.push(n);
    nos.forEach(function (no) {
      var texto = no.nodeValue, t = norm(texto), idx = t.indexOf(alvo);
      if (idx < 0) return;
      var frag = document.createDocumentFragment(), ini = 0;
      while (idx >= 0) {
        if (idx > ini) frag.appendChild(document.createTextNode(texto.slice(ini, idx)));
        var m = document.createElement('mark');
        m.className = 'busca-hit';
        m.textContent = texto.slice(idx, idx + alvo.length);
        frag.appendChild(m); hits.push(m);
        ini = idx + alvo.length;
        idx = t.indexOf(alvo, ini);
      }
      if (ini < texto.length) frag.appendChild(document.createTextNode(texto.slice(ini)));
      no.parentNode.replaceChild(frag, no);
    });
    if (hits.length) ir(0); else atualiza();
  }

  function ir(i) {
    if (!hits.length) return;
    if (atual >= 0 && hits[atual]) hits[atual].classList.remove('atual');
    atual = (i + hits.length) % hits.length;
    var m = hits[atual];
    m.classList.add('atual');
    m.scrollIntoView({ block: 'center', behavior: 'smooth' });
    atualiza();
  }

  function atualiza() {
    var tem = hits.length > 0, digitou = input.value.trim().length >= 2;
    cont.textContent = tem ? (atual + 1) + '/' + hits.length : (digitou ? '0' : '');
    bAnt.disabled = bProx.disabled = !tem;
    bLimpar.disabled = !input.value;
  }

  input.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { buscar(input.value); }, 200);
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); if (hits.length) ir(atual + (e.shiftKey ? -1 : 1)); else buscar(input.value); }
    if (e.key === 'Escape') { input.value = ''; limpar(); atualiza(); }
  });
  bAnt.addEventListener('click', function () { ir(atual - 1); });
  bProx.addEventListener('click', function () { ir(atual + 1); });
  bLimpar.addEventListener('click', function () { input.value = ''; limpar(); atualiza(); input.focus(); });
  // Ctrl+F / Cmd+F leva ao campo de pesquisa do resumo
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f' && document.activeElement !== input) {
      e.preventDefault(); input.focus(); input.select();
    }
  });
})();
