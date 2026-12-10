# Estudos Fontana · guia de trabalho

Este arquivo é a instrução permanente para qualquer conversa com o Claude neste repositório.
Quando o usuário mandar uma matéria (PDF, texto ou vídeo), siga este roteiro, sem depender de nova explicação.

## O que é o projeto
Plataforma de estudos, em HTML puro, sem servidor. Cada matéria tem **Resumo** e **Quiz**.
Entrada: início (`index.html`), matéria (`materia.html?m=<id>`), quiz (`quiz.html?m=<id>`).
A matéria é cadastrada em um único lugar: `assets/materias.js`, sempre **no final** da lista. O início mostra as mais recentes primeiro (ordem inversa do registro) e tem busca por nome, sigla ou descrição.

## Regras fixas
1. **Cadastro único.** Toda matéria nova entra em `assets/materias.js`. Não criar página de matéria à mão.
2. **Motor genérico.** `assets/quiz.js` e `assets/quiz.css` servem a todas as matérias. Não criar motor de quiz por matéria. Mudanças de visual valem para todas. Questões sem figura usam enunciado em cima e alternativas embaixo (classe `sem-fig`). **As alternativas são sempre uma lista vertical (A, B, C, D, uma embaixo da outra)**, em qualquer tela; nunca em duas colunas. Depois de responder, a lista continua visível: a correta fica verde, a marcada errada fica vermelha e as outras ficam esmaecidas. **Nenhuma alternativa some depois de responder** (o aluno precisa ler a certa e as outras); se faltar altura, elas encolhem e a tela rola.
3. **Dados separados.** O banco de questões vai em `data/<id>.js`, no formato `window.QUIZ_DATA = {id, titulo, figuras, questoes}`.
4. **Cada questão tem:** `tipo`, `assunto`, `enunciado`, `resposta`, `dica`, `explicacao`, `emOutrasPalavras`. **Só criar questões objetivas** (`tipo: "escolha"`, com `opcoes` e `correta`, o índice). **Nunca criar questões de escrever** (`tipo: "texto"`): o usuário não quer digitar respostas. Se for útil, pode haver verdadeiro ou falso, como questão de escolha. (O motor ainda aceita `texto` por causa do quiz antigo de EPR, mas não usar em matérias novas.)
5. **Textos das questões:**
   - `dica` ajuda a chegar à resposta, mas **não a entrega**.
   - `explicacao` é técnica e fundamentada no material enviado.
   - `emOutrasPalavras` é a mesma ideia, mais simples e informal.
   - **Nunca repetir as alternativas** nas explicações. Explicar o conceito e o motivo.
   - Priorizar o aprendizado, não a memorização.
   - **Alternativas equilibradas (obrigatório).** A alternativa correta **não pode ser sempre a mais longa**. As quatro alternativas devem ter tamanho e nível de detalhe parecidos, e as erradas precisam ser plausíveis (mesmo vocabulário e mesmo tipo de afirmação). A correta deve ser a maior em no máximo 35% das questões, e em algumas deve ser a mais curta ou a do meio. Não deixe a correta com ressalvas e detalhes que as erradas não têm.
   - **Posição da correta distribuída.** Misturar A, B, C e D de forma equilibrada (cada letra entre 18% e 32%), sem a mesma letra 3 vezes seguidas no arquivo. Numa mesma questão, não repetir o padrão "a correta é a última".
   - Conferir com `node tools/checar-questoes.js <id>` antes de publicar. Se der ✗, reescreva as alternativas.
6. **Consulta a normas (opcional).** Questão que depende de tabela de norma pode ter `consulta: [{doc, onde, pag}]`, com o mapa `normas: {doc: {nome, arq}}` no banco (`data/<id>.js`). Os PDFs ficam em `normas/` e o motor mostra o botão "Consultar" (abre o PDF na página `pag`). No arquivo offline os PDFs não vão junto: aparece só o texto de onde consultar. Hoje é usado no SCIP (47 questões).
7. **Bizu (assunto que vai cair).** Questão com `bizu: true` vem primeiro na rodada (embaralhada entre as bizu) e mostra o selo vermelho "★ Cai na prova". No resumo, as seções de bizu vão para o topo com a classe `sec bizu` e a etiqueta "★ Bizu · cai na prova". Hoje é usado no Salvamento Aquático.
8. **Figuras com seta:** a imagem vai em `data/img/<id>-<nome>.jpg`. O alvo é `{fig, s:[x,y], t:[x,y]}`, em que `s` é o início da seta e `t` a ponta, nas coordenadas da figura original. Peças muito próximas usam `vista:[x,y,w,h]` para dar zoom.
9. **Resumo:** HTML em `resumo/<id>.html`, usando o mesmo cabeçalho e a mesma trilha das outras páginas. Usar pouca tabela (prefira listas e blocos curtos). **Os quadros "Explicação" (técnica, azul) e "Em outras palavras" (simples, laranja) no fim de cada seção só entram em matérias que exigem interpretação, como Direito.** Em matérias práticas ou operacionais (POPs, procedimentos, comunicação, salvamento, normas técnicas), o resumo vai direto ao conteúdo, sem esses quadros. Na dúvida, perguntar ao usuário. (Isso vale só para o resumo: as questões do quiz continuam sempre com `explicacao` e `emOutrasPalavras`.) **Todo resumo em HTML inclui a busca:** `<script src="../assets/resumo-busca.js" defer></script>` antes de `</body>`. Ela cria uma barra fixa "Pesquisar no resumo", que ignora maiúsculas e acentos, marca os resultados e tem setas para ir de um ao outro (Enter e Shift+Enter; Ctrl+F leva ao campo). A barra não aparece na impressão nem no PDF. Se o material vier em PDF, o resumo é o próprio PDF em `resumo/<id>.pdf` (o leitor de PDF já tem busca).
10. **Offline (obrigatório a cada matéria com quiz).** Rodar `node tools/gerar-offline.js <id>`. Isso cria `offline/<id>-quiz.html`, um arquivo único que abre sem internet. Não editar esse arquivo à mão.
11. **Downloads.** Preencher `resumoPdf` (se houver PDF) e `quizOffline: "offline/<id>-quiz.html"` no registro da matéria.
12. **Telas.** Antes de publicar, rodar `node tools/testar-telas.js <id>` e `node tools/testar-telas.js <id> --offline`. Os dois precisam estar com "Tudo certo" ou com problemas explicados. O quiz precisa caber na tela sem rolagem em celular, tablet e computador.
13. **Português do Brasil** em todos os textos e nomes. Acentos corretos.

## Roteiro para uma matéria nova
1. Ler o material enviado. Listar os assuntos para as questões e os temas para o resumo.
2. Criar `resumo/<id>.html` (ou copiar o PDF para `resumo/<id>.pdf`). Incluir a matéria no registro com `resumo`, `resumoPdf` e `quiz`.
3. Criar `data/<id>.js` com as questões. Para figuras, colocar as imagens em `data/img/` e apontar `figuras` para elas.
4. Adicionar a entrada em `assets/materias.js`: `id`, `nome`, `sigla` (até 4 letras), `descricao` (uma linha), `cor` (hexadecimal), `resumo`, `resumoPdf`, `quiz`, `quizOffline`.
5. Gerar o offline: `node tools/gerar-offline.js <id>`.
6. Testar: `node tools/checar-questoes.js <id>` (equilíbrio das alternativas), `node tools/testar-telas.js <id>` e `node tools/testar-telas.js <id> --offline`. Requer `python3 -m http.server 8765` na pasta do projeto e `playwright` disponível.
7. Conferir o início: `index.html` lista a matéria, com os chips certos.
8. Commit em `main`, com a mensagem em português explicando o que entrou. Antes de enviar: `git pull --rebase origin main`, depois `git push origin HEAD:main`.
9. Ao final, responder de forma curta: o que entrou, quantas questões, o que ficou em branco (resumo ou quiz "em breve") e o link do arquivo offline.

## Estado atual
- **Branch `beta`:** criada a pedido do usuário para testar atualizações antes da `main`. Trabalho novo vai para `beta`; só passar para `main` quando o usuário pedir. Em 03/12/2026 a `beta` (SCIP e botão de normas) foi passada para a `main`.
- **Primeira Intervenção em Crises (PIC)** (só na `beta` por enquanto): resumo em HTML e PDF (12 seções, sem os quadros de explicação, a pedido do usuário) e quiz com 87 questões, a partir do POP-NEG-PIC, da Diretriz 002/2024-BM/3 e dos 69 slides da instrução (quase todos em imagem, lidos pelas figuras). Assuntos: introdução e mitos, conceitos, tipologia, doutrina e gerenciamento (elementos essenciais e alternativas táticas), perímetros, comportamento suicida, teoria do resultado, procedimentos da PIC, encerramento e falhas, técnicas de contato (rapport, PRIME, SOS) e bombeiro em risco. Sem bizu marcado no material. Arquivo offline gerado.
- **Comunicação Social** (só na `beta` por enquanto, a pedido do usuário): resumo em HTML e PDF (11 seções, sem os quadros de explicação, a pedido do usuário) e quiz com 73 questões, a partir das Aulas 1, 2 e 3, de "A Tríade da Oratória" (as duas últimas só em imagem, lidas pelos slides) e do Roteiro de Estudo Dirigido. O quadro "Ponto de atenção para a prova" do estudo dirigido (consequências dos ruídos e comunicação assertiva) virou **bizu**: seção 1 do resumo e as 11 primeiras questões ("Ruídos e assertividade"). A segunda matéria (PIC) veio depois, em outro arquivo.
- **Prevenção contra Incêndio (SCIP):** resumo em HTML e PDF (14 seções) e quiz com 103 questões, a partir dos slides da Unidade II (NPT 011 e compartimentação/isolamento/TRRF/CMAR), das listas de exercícios do instrutor e das normas enviadas (CSCIP 2023, NPT 003, 007, 008, 009, 010, 011 e 014). O usuário pediu atenção aos **exercícios de tabela**, que caem na prova: 37 questões com assunto "Exercício · …" (enquadramento e compartimentação, população e U.P., isolamento e afastamento, escadas e distâncias), com valores conferidos nas tabelas. As questões que dependem de tabela (47) têm botão para abrir a norma na página certa (pasta `normas/`, com CSCIP e NPTs 003, 007, 008, 009, 010, 011 e 014); o resumo tem a lista de links. O exercício 6 de compartimentação (contagem de janelas nas fotos) e os de isolamento sem gabarito foram transformados em questões com números dados no enunciado. Arquivo offline gerado.
- **Salvamento Aquático:** **bizu do instrutor** (cai na prova): marés ("QRU dos mares"), tábua de maré e fluxograma do afogamento. Estão no topo do resumo (seções 1 a 5, com destaque, tábua de maré da aula explicada e fluxograma desenhado) e são as 44 primeiras questões de cada rodada (selo "★ Cai na prova"; assuntos Marés, Tábua de maré, Fluxograma do afogamento e Graus do afogamento). O resumo explica sizígia e quadratura em quadro. Resumo em HTML e PDF (14 seções) e quiz com 94 questões objetivas, feitas a partir dos 5 PPTX do curso (Introdução, O Ambiente Aquático, Sinais e Símbolos, Suporte Básico de Vida 1 e 2), lidos também pelas imagens dos slides. Assuntos: afogamento e prevenção, reconhecer a vítima, vigilância, marés, ondas e praias, correntes, sinais e bandeiras, graus e atendimento (algoritmo de Szpilman). Nível conceitual e prático, sem números de pouca utilidade. Os gestos dos sinais terra-mar "apoio em terra" e "apoio na água" estão só nas fotos e foram descritos de forma genérica. Arquivo offline gerado.
- **Salvamento Veicular:** resumo em HTML e PDF e quiz com 62 questões objetivas, todas feitas a partir do resumo (POP-SAR-3201.1), em 8 assuntos (objetivos e conceitos, EPIs e FEAs, guarnição e pré-socorro, fases, funções de cada um, planos/reunião/zonas, erros e fatores complicadores, glossário). Arquivo offline gerado.
- **EPR (Equipamento de Proteção Respiratória):** quiz com 50 questões e arquivo offline. Sem resumo.
- **Espaço Confinado e Silos:** resumo em PDF. Sem quiz.
- **Direito Penal e Penal Militar:** resumo em HTML e PDF (`resumo/direito-penal.*`) e quiz com 127 questões, todas objetivas e **em nível "por cima"**: o usuário não faz prova de Direito e pediu só o essencial. O assunto "Artigos da prova" (40 questões) cobre a lista de artigos indicada pelo instrutor (CPM arts. 9, 12, 19, 20, 30, 33, 38, 39, 42, 43, 44, 45, 48, 49, 50, 55, 56, 57, 63, 149, 150, 163, 187, 195, 203, o 132 para a idade de extinção na deserção, prazos e caminho do IPM e cálculo da deserção); o resumo tem uma seção com essa lista logo após a seção 1. Esses artigos podem ser cobrados pelo número, mas sempre de forma simples. Foram retiradas as questões de história de teorias (causalismo, autores, escolas menores), números de artigos, penas em anos, prazos, cálculos de data e detalhes de leis extravagantes. Ao criar questões novas desta matéria, manter esse nível: conceito geral e situação prática, sem decoreba. **As 20 últimas questões (assunto "Questão do instrutor · passou na sala", campo `origem: "revisao"`, enunciado começando por "Revisão NN") vêm do PDF de revisão do instrutor: texto fiel ao original, 5 alternativas (A a E) e ordem do gabarito mantida; a `tools/checar-questoes.js` as ignora; o motor as põe sempre no fim da rodada (campo `origem`) e as mostra com selo âmbar. As revisões 11 e 12 não traziam gabarito no PDF e foram deduzidas. Por serem longas, algumas rolam um pouco em celular pequeno ou deitado (problema conhecido e aceito).** Arquivo offline gerado. O resumo tem 28 seções; o PDF foi regerado com o Chromium (Playwright). A comparação sobre o erro de proibição no Código comum (seção 25) vem do infográfico e merece confirmação com o instrutor.
- **Direito Disciplinar:** cadastrada como "em breve", sem resumo e sem quiz. Aguardando o material.

## Pendências
- Batente do quiz de EPR: o usuário vai enviar um vídeo ou marcações de tempo. O trabalho vai para um branch, não para `main`.
- Quizzes antigos (SCI, Afogamento, SCIP, APH, Espaço Confinado e Silos) continuam no histórico do Git. Só migrar quando o usuário pedir.

## Visual
- Paleta definida em `assets/estudos.css` (variáveis em `:root`, com modo escuro): fundo neutro claro, cabeçalho grafite, cor principal petróleo, destaque âmbar. A cor de cada matéria (`cor`) aparece só em detalhes (selo, faixa do topo, ícones).

## Arquivos de apoio
- `README.md`: visão geral da estrutura.
- `tools/gerar-offline.js`: gera o `.html` offline.
- `tools/testar-telas.js`: testa o quiz em vários tamanhos de tela.
- `tools/checar-questoes.js`: confere o tamanho e a posição das alternativas corretas.
