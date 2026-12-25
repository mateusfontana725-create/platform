/*
 * Monta o Resumão de uma prova com várias matérias (ex.: Provão 2026).
 * Uso:  node tools/montar-resumao.js [id-da-prova]     (padrão: provao-2026)
 * Junta, em resumo/<id>.html, o conteúdo COMPLETO do resumo de cada parte (`partes` em assets/materias.js),
 * com sumário geral, na ordem do registro. O estilo de cada resumo é mantido, restrito ao bloco da matéria.
 * Cabeçalho e estilo base vêm de resumo/<id>-revisao.html (a revisão rápida, feita à mão).
 * Rode de novo sempre que mudar um resumo das partes; depois gere o PDF.
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.resolve(__dirname, '..');
const ler = (a) => fs.readFileSync(path.join(raiz, a), 'utf8');
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(ler('assets/materias.js'), ctx);
const id = process.argv[2] || 'provao-2026';
const prova = ctx.window.MATERIAS.find((m) => m.id === id);

// prefixa cada seletor de um CSS com a classe do bloco da matéria
function escopo(css, sc) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let out = '', i = 0;
  while (i < css.length) {
    const a = css.indexOf('{', i); if (a < 0) break;
    const pre = css.slice(i, a).trim();
    let n = 1, j = a + 1;
    while (j < css.length && n) { if (css[j] === '{') n++; else if (css[j] === '}') n--; j++; }
    const corpo = css.slice(a + 1, j - 1);
    if (/^@(media|supports)/.test(pre)) out += pre + '{' + escopo(corpo, sc) + '}\n';
    else if (pre.startsWith('@')) out += pre + '{' + corpo + '}\n';
    else out += pre.split(',').map((s) => s.trim()).map((s) =>
      /^(:root|html|body)$/.test(s) ? sc : /^(html|body)\b/.test(s) ? s.replace(/^(html|body)\b/, sc) : sc + ' ' + s).join(',') + '{' + corpo + '}\n';
    i = j;
  }
  return out;
}

const base = ler('resumo/' + id + '-revisao.html');
const cabeca = base.slice(0, base.indexOf('<div class="doc">'));
let estilos = '', blocos = '', sumario = '';
for (const p of prova.partes.filter((x) => x.resumo)) {
  const h = ler(p.resumo);
  const css = (h.match(/<style>([\s\S]*?)<\/style>/) || ['', ''])[1];
  const sc = '.m-' + p.id;
  estilos += escopo(css, sc);
  const top = h.slice(h.indexOf('<div class="top">'), h.indexOf('<div class="body">'));
  let corpo = h.slice(h.indexOf('<div class="body">') + 18, h.indexOf('<div class="foot">'));
  corpo = corpo.replace(/<ol class="sumario">[\s\S]*?<\/ol>/, '');
  const titulos = []; let k = 0;
  corpo = corpo.replace(/<div class="sec([^"]*)"(?: id="[^"]*")?>(\s*<div class="sh">)([^<]*)/g, (_, c, sh, t) => {
    k++; titulos.push([p.id + '-s' + k, t.trim()]);
    return '<div class="sec' + c + '" id="' + p.id + '-s' + k + '">' + sh + t;
  });
  sumario += '<li><a href="#m-' + p.id + '"><b>' + p.nome + '</b></a><br><span class="subs">' +
    titulos.map(([a, t]) => '<a href="#' + a + '">' + t.replace(/^\d+\.\s*/, '') + '</a>').join(' · ') + '</span></li>';
  blocos += '<section class="materia m-' + p.id + '" id="m-' + p.id + '"><div class="doc">' + top +
    '<div class="body">' + corpo + '<p class="small"><a href="' + path.basename(p.resumo) + '">Abrir só o resumo de ' + p.nome + ' →</a></p></div></div></section>\n';
}
const vazias = prova.partes.filter((x) => !x.resumo).map((x) => x.nome);
const html = cabeca.replace('</style>', estilos +
  '.indice{font-size:14px;line-height:1.45;padding-left:20px;margin:6px 0 4px}.indice li{margin:0 0 10px}.indice .subs{font-size:12.5px;color:var(--muted)}.indice a{color:inherit}' +
  '.materia{margin-top:26px;scroll-margin-top:120px}.materia .sec{scroll-margin-top:120px}@media print{.materia{break-before:page}}\n</style>')
  .replace('<title>Revisão rápida · ', '<title>Resumão · ')
  .replace('href="' + id + '-revisao.pdf" download', 'href="' + id + '.pdf" download')
  .replace(/<a href="[^"]*">Resumão<\/a><span class="sep">›<\/span><span>Revisão rápida<\/span>/, '<span>Resumão</span>') +
  '<div class="doc"><div class="top"><div class="k">Resumo · ' + prova.nome + '</div><h1>Resumão do ' + prova.nome + '</h1>' +
  '<p>O conteúdo completo de todas as matérias da prova, numa página só. Use a busca ou o índice para ir direto ao assunto.</p></div><div class="bar"></div>' +
  '<div class="body"><p class="small" style="margin:0 0 8px"><a href="' + id + '-revisao.html">Prefere só os pontos principais? Abra a revisão rápida →</a></p>' +
  '<ol class="indice">' + sumario + '</ol>' +
  (vazias.length ? '<p class="small">Ainda sem material: ' + vazias.join(', ') + '.</p>' : '') + '</div></div>\n' +
  blocos + '</div>\n</div>\n<script src="../assets/resumo-busca.js" defer></script>\n</body>\n</html>\n';
fs.writeFileSync(path.join(raiz, 'resumo', id + '.html'), html);
console.log('resumo/' + id + '.html: ' + prova.partes.filter((x) => x.resumo).length + ' matérias, ' + Math.round(html.length / 1024) + ' KB');
