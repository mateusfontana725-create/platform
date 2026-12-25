/*
 * Junta os bancos das matérias de uma prova (ex.: Provão 2026) em um só.
 * Uso:  node tools/montar-provao.js [id-da-prova]   (padrão: provao-2026)
 * As matérias vêm de `partes` em assets/materias.js; entram as que têm `quiz: true` (banco em data/<id>.js).
 * Rode de novo sempre que mudar um desses bancos, e depois gerar-offline.
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.resolve(__dirname, '..');
const rodar = (arq) => { const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(raiz, arq), 'utf8'), ctx); return ctx.window; };
const id = process.argv[2] || 'provao-2026';
const prova = rodar('assets/materias.js').MATERIAS.find((m) => m.id === id);
const saida = { id, titulo: prova.nome, figuras: {}, normas: {}, materias: [], questoes: [] };
for (const p of prova.partes.filter((x) => x.quiz)) {
  const d = rodar('data/' + p.id + '.js').QUIZ_DATA;
  saida.materias.push({ id: p.id, nome: p.nome });
  Object.assign(saida.figuras, d.figuras);
  Object.assign(saida.normas, d.normas);
  d.questoes.forEach((q) => saida.questoes.push(Object.assign({ materia: p.id }, q)));
}
fs.writeFileSync(path.join(raiz, 'data', id + '.js'), '// Gerado por tools/montar-provao.js. Não editar à mão.\nwindow.QUIZ_DATA = ' + JSON.stringify(saida) + ';\n');
console.log(id + ': ' + saida.questoes.length + ' questões de ' + saida.materias.length + ' matérias');
