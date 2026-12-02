// Banco de questões: Prevenção contra Incêndio (SCIP). Teoria e exercícios de tabela (CSCIP e NPTs 007, 008, 009, 010, 011).
window.QUIZ_DATA = {
 "id": "scip",
 "titulo": "Prevenção contra Incêndio (SCIP)",
 "figuras": {},
 "normas": {
  "cscip": {
   "nome": "CSCIP",
   "arq": "normas/cscip.pdf"
  },
  "npt003": {
   "nome": "NPT 003",
   "arq": "normas/npt-003.pdf"
  },
  "npt007": {
   "nome": "NPT 007",
   "arq": "normas/npt-007.pdf"
  },
  "npt008": {
   "nome": "NPT 008",
   "arq": "normas/npt-008.pdf"
  },
  "npt009": {
   "nome": "NPT 009",
   "arq": "normas/npt-009.pdf"
  },
  "npt010": {
   "nome": "NPT 010",
   "arq": "normas/npt-010.pdf"
  },
  "npt011": {
   "nome": "NPT 011",
   "arq": "normas/npt-011.pdf"
  },
  "npt014": {
   "nome": "NPT 014",
   "arq": "normas/npt-014.pdf"
  }
 },
 "questoes": [
  {
   "tipo": "escolha",
   "assunto": "Enquadramento",
   "enunciado": "Como se mede a altura da edificação para o CSCIP?",
   "opcoes": [
    "Da soleira de entrada até o topo da cobertura.",
    "Do subsolo mais baixo até a caixa-d'água.",
    "Da soleira de entrada até o piso do último pavimento.",
    "Do nível da rua até o forro do último pavimento."
   ],
   "correta": 2,
   "resposta": "Da soleira de entrada até o piso do último pavimento.",
   "dica": "A pessoa mais distante está no chão do último andar.",
   "explicacao": "Pela NPT 003, a altura é medida da soleira de entrada até o piso do último pavimento, sem contar casa de máquinas, barrilete e reservatórios.",
   "emOutrasPalavras": "Conta até o chão do último andar, não até o telhado."
  },
  {
   "tipo": "escolha",
   "assunto": "Enquadramento",
   "enunciado": "Pela carga de incêndio, uma edificação com 800 MJ/m² é de risco:",
   "opcoes": [
    "moderado.",
    "leve.",
    "elevado.",
    "especial."
   ],
   "correta": 0,
   "resposta": "moderado.",
   "dica": "Leve vai até 300; elevado passa de 1.200.",
   "explicacao": "A Tabela 3 do CSCIP classifica: leve até 300 MJ/m², moderado acima de 300 até 1.200 e elevado acima de 1.200 MJ/m².",
   "emOutrasPalavras": "800 fica no meio: risco moderado.",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabelas 2 e 3",
     "pag": 11
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Enquadramento",
   "enunciado": "Quando uma edificação de risco leve pode usar as exigências simples da Tabela 5?",
   "opcoes": [
    "Área até 3.000 m² e altura até 12 m.",
    "Qualquer área, desde que seja térrea.",
    "Área até 750 m², qualquer que seja a altura.",
    "Área até 1.500 m² e altura até 9 m."
   ],
   "correta": 3,
   "resposta": "Área até 1.500 m² e altura até 9 m.",
   "dica": "São dois limites ao mesmo tempo.",
   "explicacao": "A Tabela 5 vale para risco leve com área ≤ 1.500 m² e altura ≤ 9 m, ou risco moderado/elevado com área ≤ 1.000 m² e altura ≤ 6 m. Acima disso, usam-se as Tabelas 6.",
   "emOutrasPalavras": "Pequena e baixa: Tabela 5. Passou disso: Tabela 6.",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabela 5",
     "pag": 12
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Enquadramento",
   "enunciado": "Em que ordem acontecem as fases do tempo de evacuação?",
   "opcoes": [
    "Pré-movimento, alarme e abandono efetivo.",
    "Alarme, pré-movimento e abandono efetivo.",
    "Abandono efetivo, alarme e pré-movimento.",
    "Alarme, abandono efetivo e pré-movimento."
   ],
   "correta": 1,
   "resposta": "Alarme, pré-movimento e abandono efetivo.",
   "dica": "Primeiro alguém percebe o incêndio.",
   "explicacao": "Após o início do incêndio há o tempo de alarme (identificação), o pré-movimento (decisão de abandonar) e o abandono efetivo, com margem de segurança antes de a saída deixar de ser segura.",
   "emOutrasPalavras": "Primeiro percebe, depois decide sair, depois sai."
  },
  {
   "tipo": "escolha",
   "assunto": "Enquadramento",
   "enunciado": "Uma casa noturna (boate) pertence a qual divisão?",
   "opcoes": [
    "F-8.",
    "F-6.",
    "C-2.",
    "E-3."
   ],
   "correta": 1,
   "resposta": "F-6.",
   "dica": "É local de reunião de público.",
   "explicacao": "Pela Tabela 1 do CSCIP, casas de shows, casas noturnas e boates são F-6. F-8 é local de refeição e C-2 é comércio.",
   "emOutrasPalavras": "Boate é F-6.",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabela 1",
     "pag": 7
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Compartimentação",
   "enunciado": "Qual a diferença entre compartimentação horizontal e vertical?",
   "opcoes": [
    "Horizontal separa prédios vizinhos; vertical separa ambientes do mesmo andar.",
    "Horizontal é feita com portas; vertical é feita só com chuveiros automáticos.",
    "Horizontal vale para térreas; vertical vale só para prédios acima de 30 m.",
    "Horizontal separa ambientes do mesmo pavimento; vertical separa pavimentos."
   ],
   "correta": 3,
   "resposta": "Horizontal separa ambientes do mesmo pavimento; vertical separa pavimentos.",
   "dica": "Pense em \"de lado\" e \"de andar para andar\".",
   "explicacao": "A compartimentação horizontal impede o fogo de passar para outros ambientes no plano do pavimento; a vertical impede a passagem entre pavimentos consecutivos.",
   "emOutrasPalavras": "Horizontal: para o lado. Vertical: para o andar de cima."
  },
  {
   "tipo": "escolha",
   "assunto": "Compartimentação",
   "enunciado": "O que acontece quando não existe compartimentação vertical entre pavimentos?",
   "opcoes": [
    "As áreas dos pavimentos são somadas para comparar com a área máxima.",
    "Cada pavimento continua sendo avaliado separadamente.",
    "A edificação passa automaticamente para a Tabela 5.",
    "A área máxima de compartimentação é dobrada."
   ],
   "correta": 0,
   "resposta": "As áreas dos pavimentos são somadas para comparar com a área máxima.",
   "dica": "Os andares passam a ser um só espaço para o fogo.",
   "explicacao": "Pela NPT 009, a inexistência ou quebra da compartimentação vertical implica a soma das áreas dos pavimentos para o cálculo da área máxima do Anexo B.",
   "emOutrasPalavras": "Juntou os andares? Soma as áreas."
  },
  {
   "tipo": "escolha",
   "assunto": "Compartimentação",
   "enunciado": "Com telhado combustível, a parede de compartimentação deve:",
   "opcoes": [
    "terminar 1,0 m abaixo do telhado.",
    "ser feita só até o forro.",
    "subir pelo menos 1,0 m acima da cobertura.",
    "ter uma janela de ventilação no topo."
   ],
   "correta": 2,
   "resposta": "subir pelo menos 1,0 m acima da cobertura.",
   "dica": "O fogo não pode passar por cima da parede.",
   "explicacao": "Com cobertura combustível, a parede deve se estender no mínimo 1,0 m acima da linha da cobertura. Dispensa-se se as telhas estiverem a pelo menos 2 m da parede.",
   "emOutrasPalavras": "A parede passa 1 m do telhado para o fogo não pular por cima."
  },
  {
   "tipo": "escolha",
   "assunto": "Compartimentação",
   "enunciado": "Aberturas na mesma fachada, em lados opostos de uma parede de compartimentação, devem ter entre si:",
   "opcoes": [
    "0,5 m de parede, ou uma aba de 0,20 m.",
    "4,0 m de parede, sem possibilidade de aba.",
    "2,0 m de parede, ou uma aba de 0,90 m.",
    "10 m de afastamento, em qualquer caso."
   ],
   "correta": 2,
   "resposta": "2,0 m de parede, ou uma aba de 0,90 m.",
   "dica": "Há um afastamento padrão e uma alternativa com prolongamento.",
   "explicacao": "A NPT 009 exige 2,0 m de parede entre aberturas em lados opostos, que podem ser substituídos por prolongamento externo da parede de 0,90 m.",
   "emOutrasPalavras": "2 m de parede entre as janelas, ou uma aba de 90 cm."
  },
  {
   "tipo": "escolha",
   "assunto": "Compartimentação",
   "enunciado": "Qual a diferença entre elemento corta-fogo e para-chamas?",
   "opcoes": [
    "O corta-fogo também faz isolamento térmico; o para-chamas, não.",
    "O para-chamas também faz isolamento térmico; o corta-fogo, não.",
    "O corta-fogo não segura fumaça; o para-chamas segura.",
    "São nomes diferentes para a mesma propriedade."
   ],
   "correta": 0,
   "resposta": "O corta-fogo também faz isolamento térmico; o para-chamas, não.",
   "dica": "Os dois seguram chamas e fumaça.",
   "explicacao": "Corta-fogo garante resistência, estanqueidade e isolamento térmico. Para-chamas garante resistência e estanqueidade, sem isolar o calor.",
   "emOutrasPalavras": "Os dois seguram a chama; só o corta-fogo segura também o calor."
  },
  {
   "tipo": "escolha",
   "assunto": "Compartimentação",
   "enunciado": "Quantos pavimentos consecutivos podem ser interligados (átrio, escada rolante) com compartimentação vertical exigida?",
   "opcoes": [
    "Até cinco, sem limite de área.",
    "Nenhum, a interligação é proibida.",
    "Até dois, apenas no subsolo.",
    "Até três, se a soma das áreas couber no Anexo B."
   ],
   "correta": 3,
   "resposta": "Até três, se a soma das áreas couber no Anexo B.",
   "dica": "Há um limite de pavimentos e de área.",
   "explicacao": "O item 6.5.1 permite interligar até três pavimentos consecutivos acima do térreo, desde que a soma das áreas não ultrapasse a área máxima do Anexo B. Não vale para fachadas e shafts.",
   "emOutrasPalavras": "Até 3 andares juntos, se a área somada couber."
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "Prédio residencial de 8 pavimentos, pé-direito de 3,5 m e 250 m² por pavimento. Qual é a altura da edificação?",
   "opcoes": [
    "28,0 m.",
    "24,5 m.",
    "21,0 m.",
    "31,5 m."
   ],
   "correta": 1,
   "resposta": "24,5 m.",
   "dica": "Conte até o piso do último pavimento.",
   "explicacao": "Do térreo ao piso do 8º pavimento há 7 pés-direitos: 7 × 3,5 = 24,5 m. A área total é 8 × 250 = 2.000 m².",
   "emOutrasPalavras": "São 7 \"degraus\" de 3,5 m até o chão do último andar.",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabelas 2 e 3",
     "pag": 11
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "O mesmo prédio residencial (A-2, 2.000 m², 24,5 m, 300 MJ/m²) se enquadra em qual tabela do CSCIP?",
   "opcoes": [
    "Tabela 5.",
    "Tabela 6A.",
    "Tabela 6C.",
    "Tabela 6D."
   ],
   "correta": 1,
   "resposta": "Tabela 6A.",
   "dica": "Passou dos limites da Tabela 5; veja o grupo.",
   "explicacao": "Risco leve, mas com área acima de 1.500 m² e altura acima de 9 m: sai da Tabela 5. Como é residencial (grupo A), usa-se a Tabela 6A.",
   "emOutrasPalavras": "Grande e alto, grupo A: Tabela 6A.",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabela 5",
     "pag": 12
    },
    {
     "doc": "cscip",
     "onde": "Tabela 6A",
     "pag": 13
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "Na Tabela 6A, para o residencial de 24,5 m, que compartimentação é exigida?",
   "opcoes": [
    "Horizontal, com área máxima de 1.500 m².",
    "Horizontal e vertical, sem nenhuma nota.",
    "Nenhuma, residencial é sempre dispensado.",
    "Vertical, com a nota 2 (pode ser controle de fumaça nos átrios)."
   ],
   "correta": 3,
   "resposta": "Vertical, com a nota 2 (pode ser controle de fumaça nos átrios).",
   "dica": "Na faixa de 23 a 30 m aparece o X².",
   "explicacao": "Na coluna 23 < H ≤ 30 m, a Tabela 6A marca compartimentação vertical com a nota 2, que permite substituí-la por controle de fumaça somente nos átrios. A horizontal não é exigida no grupo A.",
   "emOutrasPalavras": "Prédio de apartamento alto: compartimentação vertical (nota 2).",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabela 6A",
     "pag": 13
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "Para esse residencial A-2, qual é a área máxima de compartimentação no Anexo B da NPT 009?",
   "opcoes": [
    "Não se aplica: o grupo A está dispensado (traço).",
    "1.500 m² por compartimento.",
    "2.000 m² por compartimento.",
    "5.000 m² por compartimento."
   ],
   "correta": 0,
   "resposta": "Não se aplica: o grupo A está dispensado (traço).",
   "dica": "Veja o que significa o traço na tabela.",
   "explicacao": "No Anexo B, as divisões A-1, A-2 e A-3 aparecem com traço: estão dispensadas de área máxima, mantendo apenas a compartimentação vertical exigida.",
   "emOutrasPalavras": "Para apartamento não tem área máxima.",
   "consulta": [
    {
     "doc": "npt009",
     "onde": "Anexo B",
     "pag": 21
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "Loja de departamentos (C-2), térrea, 2.100 m², carga de incêndio de 800 MJ/m². Qual tabela se aplica?",
   "opcoes": [
    "Tabela 5.",
    "Tabela 6D.",
    "Tabela 6C.",
    "Tabela 6J.1."
   ],
   "correta": 2,
   "resposta": "Tabela 6C.",
   "dica": "Risco moderado passa da Tabela 5 acima de 1.000 m².",
   "explicacao": "Com 800 MJ/m² o risco é moderado; a Tabela 5 só vai até 1.000 m². Com 2.100 m², usa-se a tabela do grupo C: 6C.",
   "emOutrasPalavras": "Comércio grande: Tabela 6C.",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabela 5",
     "pag": 12
    },
    {
     "doc": "cscip",
     "onde": "Tabela 6C",
     "pag": 16
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "Na loja C-2 térrea de 2.100 m², qual a exigência de compartimentação e a área máxima?",
   "opcoes": [
    "Vertical (nota 3), área máxima de 1.500 m².",
    "Horizontal (nota 2), área máxima de 2.000 m².",
    "Horizontal (nota 1), área máxima de 5.000 m².",
    "Nenhuma exigência, área dispensada."
   ],
   "correta": 2,
   "resposta": "Horizontal (nota 1), área máxima de 5.000 m².",
   "dica": "A coluna é a da edificação térrea.",
   "explicacao": "Na Tabela 6C, térrea, há compartimentação horizontal com a nota 1 (pode ser substituída por chuveiros automáticos). No Anexo B, C-2 térrea tem área máxima de 5.000 m², maior que os 2.100 m² da loja.",
   "emOutrasPalavras": "Loja térrea: compartimentação horizontal até 5.000 m². Cabe inteira.",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabela 6C",
     "pag": 16
    },
    {
     "doc": "npt009",
     "onde": "Anexo B",
     "pag": 21
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "Casa noturna (F-6), térrea, 500 m², carga de 600 MJ/m². Qual tabela e qual compartimentação?",
   "opcoes": [
    "Tabela 5, sem compartimentação.",
    "Tabela 6F.2, com compartimentação vertical.",
    "Tabela 6F.4, com compartimentação horizontal.",
    "Tabela 5, com compartimentação horizontal."
   ],
   "correta": 0,
   "resposta": "Tabela 5, sem compartimentação.",
   "dica": "Risco moderado, área até 1.000 m² e altura até 6 m.",
   "explicacao": "Com risco moderado, 500 m² e térrea, a edificação cabe na Tabela 5, que não traz compartimentação entre as medidas exigidas.",
   "emOutrasPalavras": "Boate pequena e térrea: Tabela 5, sem compartimentação.",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabela 5",
     "pag": 12
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "Barracão de 25 m × 100 m, térreo, depósito de material incombustível (J-1, 18 MJ/m²). Qual a situação?",
   "opcoes": [
    "Tabela 5, com compartimentação horizontal.",
    "Tabela 6J.1, com área máxima de 10.000 m².",
    "Tabela 6C, com compartimentação vertical.",
    "Tabela 6J.1, sem compartimentação exigida."
   ],
   "correta": 3,
   "resposta": "Tabela 6J.1, sem compartimentação exigida.",
   "dica": "São 2.500 m² de risco leve.",
   "explicacao": "Área de 2.500 m² ultrapassa 1.500 m², então vai para a Tabela 6J.1. Para J-1 não há compartimentação exigida, e o Anexo B traz traço (dispensado).",
   "emOutrasPalavras": "Depósito de coisa que não queima: tabela 6J.1 e não precisa compartimentar.",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabela 6J.1",
     "pag": 40
    },
    {
     "doc": "npt009",
     "onde": "Anexo B",
     "pag": 21
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "Prédio de escritórios (D-1), 3 pavimentos com pé-direito de 5 m, 1.600 m² no total. Qual é a altura e a tabela?",
   "opcoes": [
    "15 m, Tabela 6D.",
    "10 m, Tabela 6D.",
    "10 m, Tabela 5.",
    "15 m, Tabela 6C."
   ],
   "correta": 1,
   "resposta": "10 m, Tabela 6D.",
   "dica": "Conte até o piso do último pavimento.",
   "explicacao": "Do térreo ao piso do 3º pavimento há 2 pés-direitos: 2 × 5 = 10 m. Com 1.600 m², passa da Tabela 5 e vai para a do grupo D: 6D.",
   "emOutrasPalavras": "Dois andares de 5 m: 10 m. Escritório: Tabela 6D.",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabela 6D",
     "pag": 18
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "No prédio de escritórios de 10 m (Tabela 6D), qual compartimentação e área máxima valem?",
   "opcoes": [
    "Vertical (nota 6), área máxima de 2.500 m².",
    "Horizontal (nota 1), área máxima de 1.500 m².",
    "Horizontal (nota 2), área máxima de 5.000 m².",
    "Nenhuma, área dispensada pelo traço."
   ],
   "correta": 1,
   "resposta": "Horizontal (nota 1), área máxima de 1.500 m².",
   "dica": "Faixa de 6 a 12 m, grupo D.",
   "explicacao": "Na Tabela 6D, 6 < H ≤ 12 m, há compartimentação horizontal com a nota 1 (substituível por chuveiros). No Anexo B, D-1 nessa faixa tem 1.500 m², menos que os 1.600 m² do prédio.",
   "emOutrasPalavras": "Escritório de 10 m: compartimentar até 1.500 m². Como tem 1.600, precisa dividir ou pôr chuveiro.",
   "consulta": [
    {
     "doc": "cscip",
     "onde": "Tabela 6D",
     "pag": 18
    },
    {
     "doc": "npt009",
     "onde": "Anexo B",
     "pag": 21
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "Dois blocos com fachadas idênticas de 20 m × 12,5 m, cada uma com 6 janelas de 3 × 1,5 m. Qual a % de abertura?",
   "opcoes": [
    "Cerca de 22%.",
    "Cerca de 5%.",
    "Cerca de 54%.",
    "Cerca de 11%."
   ],
   "correta": 3,
   "resposta": "Cerca de 11%.",
   "dica": "Some as aberturas das duas fachadas e divida pelas duas áreas.",
   "explicacao": "Aberturas: 2 × 6 × (3 × 1,5) = 54 m². Fachadas: 2 × (20 × 12,5) = 500 m². 54 ÷ 500 = 10,8%.",
   "emOutrasPalavras": "Janelas somam 54 m² em 500 m² de fachada: uns 11%.",
   "consulta": [
    {
     "doc": "npt009",
     "onde": "Tabela 1",
     "pag": 5
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "Com 10,8% de abertura, qual a distância de compartimentação entre as fachadas paralelas (Tabela 1 da NPT 009)?",
   "opcoes": [
    "4 m.",
    "5 m.",
    "6 m.",
    "8 m."
   ],
   "correta": 0,
   "resposta": "4 m.",
   "dica": "Veja a primeira faixa da tabela.",
   "explicacao": "A Tabela 1 da NPT 009 dá 4 m para até 20% de abertura; 5 m de 21 a 30%; e assim por diante até 10 m acima de 70%.",
   "emOutrasPalavras": "Até 20% de janela: 4 metros.",
   "consulta": [
    {
     "doc": "npt009",
     "onde": "Tabela 1",
     "pag": 5
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Enquadramento e compartimentação",
   "enunciado": "Dois galpões com fachadas idênticas de 8 m × 5 m, cada uma com 2 portas de 3 × 3 m. Qual a distância de compartimentação?",
   "opcoes": [
    "4 m.",
    "9 m.",
    "7 m.",
    "10 m."
   ],
   "correta": 2,
   "resposta": "7 m.",
   "dica": "Calcule a % e procure a faixa.",
   "explicacao": "Aberturas: 2 × 2 × 9 = 36 m². Fachadas: 2 × 40 = 80 m². 36 ÷ 80 = 45%, faixa de 41 a 50%: 7 m.",
   "emOutrasPalavras": "Fachada quase metade aberta (45%): 7 metros.",
   "consulta": [
    {
     "doc": "npt009",
     "onde": "Tabela 1",
     "pag": 5
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Isolamento de risco",
   "enunciado": "Qual o objetivo do isolamento de risco?",
   "opcoes": [
    "Separar pavimentos do mesmo prédio para conter a fumaça.",
    "Isolar a área de refúgio do restante do pavimento.",
    "Separar blocos para que o incêndio de um não passe para o outro.",
    "Afastar o público da área de trabalho dos bombeiros."
   ],
   "correta": 2,
   "resposta": "Separar blocos para que o incêndio de um não passe para o outro.",
   "dica": "Fala de blocos ou prédios.",
   "explicacao": "O isolamento de risco separa edificações (blocos) por distância ou parede corta-fogo, para que cada uma seja tratada como independente e o fogo não se propague entre elas.",
   "emOutrasPalavras": "Afastar ou separar os prédios para o fogo não pular de um para outro."
  },
  {
   "tipo": "escolha",
   "assunto": "Isolamento de risco",
   "enunciado": "O isolamento de risco é obrigatório?",
   "opcoes": [
    "Não, é uma opção do projeto.",
    "Sim, para toda edificação no mesmo lote.",
    "Sim, para todas as edificações térreas.",
    "Só em municípios sem Corpo de Bombeiros."
   ],
   "correta": 0,
   "resposta": "Não, é uma opção do projeto.",
   "dica": "O slide resume: \"não é exigência\".",
   "explicacao": "O isolamento é uma opção: quem quer tratar blocos do mesmo lote como independentes precisa comprovar o isolamento. Edificações em lotes distintos já são independentes.",
   "emOutrasPalavras": "Não é obrigado. Mas, se quiser que cada bloco conte sozinho, tem que isolar."
  },
  {
   "tipo": "escolha",
   "assunto": "Isolamento de risco",
   "enunciado": "Por que vale a pena isolar dois galpões E-1 de 1.290 m² no mesmo lote?",
   "opcoes": [
    "Os dois passam a dispensar extintores e saídas.",
    "A carga de incêndio dos dois é zerada.",
    "Os dois passam a exigir compartimentação vertical.",
    "Cada um vai para a Tabela 5, com menos exigências."
   ],
   "correta": 3,
   "resposta": "Cada um vai para a Tabela 5, com menos exigências.",
   "dica": "Juntos somam 2.580 m².",
   "explicacao": "Sem isolamento, somam 2.580 m² e caem na Tabela 6E, com hidrantes, alarme e segurança estrutural. Isolados, cada um tem 1.290 m² e fica na Tabela 5.",
   "emOutrasPalavras": "Isolados, cada galpão é \"pequeno\" e pede menos coisa."
  },
  {
   "tipo": "escolha",
   "assunto": "Isolamento de risco",
   "enunciado": "Como deve ser a parede corta-fogo usada para isolamento de risco?",
   "opcoes": [
    "Com portas corta-fogo P90 e TRRF de 60 min.",
    "Sem nenhuma abertura e com TRRF mínimo de 120 min.",
    "Com janelas protegidas e TRRF de 30 min.",
    "Com abertura de ventilação e qualquer TRRF."
   ],
   "correta": 1,
   "resposta": "Sem nenhuma abertura e com TRRF mínimo de 120 min.",
   "dica": "Para isolar, não pode haver passagem.",
   "explicacao": "Pela NPT 007, a parede corta-fogo de isolamento não pode ter nenhum tipo de abertura, mesmo protegida, e seu TRRF não pode ser inferior a 120 min. Deve ultrapassar 1 m a cumieira.",
   "emOutrasPalavras": "Paredão sem porta nem janela, que aguenta pelo menos 2 horas."
  },
  {
   "tipo": "escolha",
   "assunto": "Isolamento de risco",
   "enunciado": "Na fórmula D = α × (largura ou altura) + β, o que define o valor de β?",
   "opcoes": [
    "A carga de incêndio da edificação expositora.",
    "Se há ou não Corpo de Bombeiros no município.",
    "A porcentagem de abertura da fachada.",
    "O número de pavimentos da edificação."
   ],
   "correta": 1,
   "resposta": "Se há ou não Corpo de Bombeiros no município.",
   "dica": "É um coeficiente de segurança.",
   "explicacao": "β vale 1,5 m em município com Corpo de Bombeiros e 3,0 m em município sem. A carga, a abertura e a relação entre as dimensões entram no α.",
   "emOutrasPalavras": "Sem bombeiro na cidade, soma mais distância."
  },
  {
   "tipo": "escolha",
   "assunto": "Isolamento de risco",
   "enunciado": "Pela NPT 007, uma carga de incêndio de 700 MJ/m² tem severidade:",
   "opcoes": [
    "I.",
    "III.",
    "IV.",
    "II."
   ],
   "correta": 3,
   "resposta": "II.",
   "dica": "A faixa I vai até 680 MJ/m².",
   "explicacao": "A Tabela 2 da NPT 007 classifica a severidade: I de 0 a 680 MJ/m², II de 681 a 1.460 e III acima de 1.460.",
   "emOutrasPalavras": "700 passou de 680: severidade II.",
   "consulta": [
    {
     "doc": "npt007",
     "onde": "Tabela 2",
     "pag": 7
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Isolamento de risco",
   "enunciado": "Qual o efeito dos chuveiros automáticos no cálculo do isolamento?",
   "opcoes": [
    "Reduzem a severidade em um nível.",
    "Eliminam a distância de separação.",
    "Dobram o valor de β.",
    "Não alteram o cálculo."
   ],
   "correta": 0,
   "resposta": "Reduzem a severidade em um nível.",
   "dica": "A NPT 007 trata isso no item 6.1.1.8.",
   "explicacao": "Com chuveiros automáticos, a classificação de severidade cai um nível. Se já for I, pode-se reduzir o α em 50%.",
   "emOutrasPalavras": "Tem chuveiro? O risco cai um degrau."
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Isolamento e afastamento",
   "enunciado": "Escritório com 700 MJ/m², fachada de 50 m × 15 m, sem compartimentação, 60% de abertura, cidade com CB. Com α = 2,88, qual é D?",
   "opcoes": [
    "43,2 m.",
    "46,2 m.",
    "44,7 m.",
    "145,5 m."
   ],
   "correta": 2,
   "resposta": "44,7 m.",
   "dica": "Multiplique α pela menor dimensão e some β.",
   "explicacao": "D = α × menor dimensão + β = 2,88 × 15 + 1,5 = 43,2 + 1,5 = 44,7 m (exemplo 1 do Anexo C da NPT 007).",
   "emOutrasPalavras": "2,88 vezes 15 dá 43,2; mais 1,5 de bombeiro: 44,7 m.",
   "consulta": [
    {
     "doc": "npt007",
     "onde": "Tabela A-1",
     "pag": 12
    },
    {
     "doc": "npt007",
     "onde": "Anexo C",
     "pag": 14
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Isolamento e afastamento",
   "enunciado": "No exemplo do escritório de fachada 50 m × 15 m, qual valor de x se usa na Tabela A-1?",
   "opcoes": [
    "3,2, porque é o valor mais próximo de 3,33.",
    "15, porque é a menor dimensão da fachada.",
    "4, porque 50 ÷ 15 = 3,33 e arredonda para cima.",
    "50, porque é a maior dimensão da fachada."
   ],
   "correta": 2,
   "resposta": "4, porque 50 ÷ 15 = 3,33 e arredonda para cima.",
   "dica": "x é uma razão entre as dimensões.",
   "explicacao": "x = maior ÷ menor = 50 ÷ 15 = 3,33. Valor intermediário: adota-se o imediatamente superior na Tabela A-1, que é 4,0.",
   "emOutrasPalavras": "Divide 50 por 15 e sobe para o próximo da tabela: 4.",
   "consulta": [
    {
     "doc": "npt007",
     "onde": "Tabela A-1",
     "pag": 12
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Isolamento e afastamento",
   "enunciado": "O mesmo escritório, agora compartimentado entre pisos (pé-direito 3 m) e com 20% de abertura, tem α = 1,34. Qual é D?",
   "opcoes": [
    "5,52 m.",
    "4,02 m.",
    "21,6 m.",
    "44,7 m."
   ],
   "correta": 0,
   "resposta": "5,52 m.",
   "dica": "Com compartimentação, a menor dimensão é o pé-direito.",
   "explicacao": "Com compartimentação, considera-se a fachada do maior compartimento: 50 m × 3 m. D = 1,34 × 3 + 1,5 = 5,52 m (exemplo 2 da NPT 007).",
   "emOutrasPalavras": "Compartimentou, a conta usa só 3 m de altura: dá 5,52 m.",
   "consulta": [
    {
     "doc": "npt007",
     "onde": "Tabela A-1",
     "pag": 12
    },
    {
     "doc": "npt007",
     "onde": "Anexo C",
     "pag": 14
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Isolamento e afastamento",
   "enunciado": "Edificação de risco leve, 2 pavimentos, 8 m de altura, 1.200 m², 25% de abertura, cidade com CB. Pela Tabela 3 da NPT 007, a distância é:",
   "opcoes": [
    "6 m.",
    "10 m.",
    "12 m.",
    "8 m."
   ],
   "correta": 3,
   "resposta": "8 m.",
   "dica": "Use a linha de 21 a 30% e a coluna de 2 pavimentos.",
   "explicacao": "Como é risco leve, altura ≤ 9 m e área < 1.500 m², pode-se usar a Tabela 3. Para 21 a 30% e 2 pavimentos, a distância é 8 m.",
   "emOutrasPalavras": "Faixa de 25% com 2 andares: 8 metros.",
   "consulta": [
    {
     "doc": "npt007",
     "onde": "Tabela 3",
     "pag": 9
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Isolamento e afastamento",
   "enunciado": "Na mesma situação (Tabela 3 deu 8 m), se o município não tiver Corpo de Bombeiros, a distância passa a ser:",
   "opcoes": [
    "8 m.",
    "12 m.",
    "9,5 m.",
    "16 m."
   ],
   "correta": 1,
   "resposta": "12 m.",
   "dica": "A nota 4 da Tabela 3 manda acrescentar uma porcentagem.",
   "explicacao": "Sem Corpo de Bombeiros no município, acrescenta-se 50% à distância da Tabela 3: 8 + 4 = 12 m.",
   "emOutrasPalavras": "Sem bombeiro, aumenta metade: 8 vira 12.",
   "consulta": [
    {
     "doc": "npt007",
     "onde": "Tabela 3",
     "pag": 9
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Isolamento e afastamento",
   "enunciado": "Prédio baixo com cobertura que não atende ao TRRF, ao lado de um prédio mais alto. Dois pisos contribuem para o fogo pela cobertura. Qual a distância mínima (Tabela 4)?",
   "opcoes": [
    "4 m.",
    "6 m.",
    "8 m.",
    "10 m."
   ],
   "correta": 1,
   "resposta": "6 m.",
   "dica": "A Tabela 4 depende do número de pisos que contribuem.",
   "explicacao": "Pela Tabela 4 da NPT 007: 1 piso contribuindo, 4 m; 2 pisos, 6 m; 3 ou mais, 8 m.",
   "emOutrasPalavras": "Dois andares queimando pela cobertura: 6 metros.",
   "consulta": [
    {
     "doc": "npt007",
     "onde": "Tabela 4",
     "pag": 10
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Isolamento e afastamento",
   "enunciado": "Dois prédios de alturas diferentes no mesmo lote. Qual distância de isolamento deve ser adotada?",
   "opcoes": [
    "Sempre a calculada para o prédio mais alto.",
    "Sempre a da cobertura, desconsiderando as fachadas.",
    "A média das distâncias calculadas para os dois.",
    "A mais rigorosa entre fachada-fachada e cobertura-fachada."
   ],
   "correta": 3,
   "resposta": "A mais rigorosa entre fachada-fachada e cobertura-fachada.",
   "dica": "Calcule as possibilidades e escolha com segurança.",
   "explicacao": "Pelo item 6.3.1, em alturas diferentes adota-se a distância mais rigorosa: o método das fachadas para os dois prédios e o da cobertura para o mais baixo.",
   "emOutrasPalavras": "Faz todas as contas e fica com a maior."
  },
  {
   "tipo": "escolha",
   "assunto": "TRRF e segurança estrutural",
   "enunciado": "O que é TRRF?",
   "opcoes": [
    "Tempo que os elementos construtivos devem resistir ao fogo, definido em norma.",
    "Temperatura máxima que a estrutura suporta antes de derreter.",
    "Tempo que a brigada leva para chegar ao local do incêndio.",
    "Taxa de liberação de calor dos materiais de revestimento."
   ],
   "correta": 0,
   "resposta": "Tempo que os elementos construtivos devem resistir ao fogo, definido em norma.",
   "dica": "É um tempo exigido.",
   "explicacao": "TRRF é o Tempo Requerido de Resistência ao Fogo: duração mínima em que os elementos construtivos mantêm integridade, estanqueidade e isolamento.",
   "emOutrasPalavras": "É quanto tempo a estrutura tem que aguentar o fogo."
  },
  {
   "tipo": "escolha",
   "assunto": "TRRF e segurança estrutural",
   "enunciado": "Qual o TRRF de um escritório (D-1) com 10 m de altura, pela Tabela A da NPT 008?",
   "opcoes": [
    "30 min.",
    "90 min.",
    "60 min.",
    "120 min."
   ],
   "correta": 2,
   "resposta": "60 min.",
   "dica": "A faixa é de 6 a 12 m (classe P2).",
   "explicacao": "Na Tabela A, D-1 a D-3 na classe P2 (6 < h ≤ 12 m) exigem 60 min.",
   "emOutrasPalavras": "Escritório de 10 m: 1 hora.",
   "consulta": [
    {
     "doc": "npt008",
     "onde": "Tabela A",
     "pag": 10
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "TRRF e segurança estrutural",
   "enunciado": "Qual o TRRF de um residencial (A-2) com 24,5 m de altura?",
   "opcoes": [
    "60 min.",
    "30 min.",
    "90 min.",
    "120 min."
   ],
   "correta": 2,
   "resposta": "90 min.",
   "dica": "Faixa de 23 a 30 m (classe P4).",
   "explicacao": "Na Tabela A, A-1 a A-3 na classe P4 (23 < h ≤ 30 m) exigem 90 min.",
   "emOutrasPalavras": "Apartamento de 24,5 m: 1 hora e meia.",
   "consulta": [
    {
     "doc": "npt008",
     "onde": "Tabela A",
     "pag": 10
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "TRRF e segurança estrutural",
   "enunciado": "Qual destes elementos NUNCA pode ser isento de TRRF?",
   "opcoes": [
    "Elementos de compartimentação e isolamento de risco.",
    "Coberturas sem função de piso e fora da rota de fuga.",
    "Mezaninos com estrutura independente e menos de 750 m².",
    "Escadas abertas sem material combustível."
   ],
   "correta": 0,
   "resposta": "Elementos de compartimentação e isolamento de risco.",
   "dica": "Pense no que protege a fuga e separa os riscos.",
   "explicacao": "O item A2.2 não permite isenção para subsolos grandes, escadas e elevadores de segurança, isolamento e compartimentação, e grupos L, M-1, M-2 e M-3. As outras opções estão entre as isenções.",
   "emOutrasPalavras": "Parede corta-fogo e escada de segurança sempre precisam aguentar o fogo.",
   "consulta": [
    {
     "doc": "npt008",
     "onde": "item A2",
     "pag": 8
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "TRRF e segurança estrutural",
   "enunciado": "Uma edificação térrea pode ter o TRRF reduzido em 30 min quando:",
   "opcoes": [
    "tem extintores em todos os ambientes.",
    "tem menos de dois pavimentos de subsolo.",
    "tem saída de emergência com barra antipânico.",
    "tem chuveiros automáticos."
   ],
   "correta": 3,
   "resposta": "tem chuveiros automáticos.",
   "dica": "É uma medida que combate o fogo sozinha.",
   "explicacao": "O item A2.4 permite reduzir 30 min em térreas com chuveiros automáticos, ou com até 5.000 m² e duas fachadas de acesso de viatura (50% do perímetro), ou lateralmente abertas.",
   "emOutrasPalavras": "Térrea com sprinkler: 30 minutos a menos.",
   "consulta": [
    {
     "doc": "npt008",
     "onde": "item A2.4",
     "pag": 9
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "TRRF e segurança estrutural",
   "enunciado": "Qual destas propriedades faz parte da resistência ao fogo?",
   "opcoes": [
    "Combustibilidade: queimar devagar e sem fumaça.",
    "Estanqueidade: não deixar passar chamas e gases.",
    "Flexibilidade: dobrar sem quebrar com o calor.",
    "Transparência: permitir ver o fogo do outro lado."
   ],
   "correta": 1,
   "resposta": "Estanqueidade: não deixar passar chamas e gases.",
   "dica": "São três: integridade, estanqueidade e isolamento.",
   "explicacao": "Resistência ao fogo é manter, por um tempo, a integridade, a estanqueidade (vedação a chamas e gases) e o isolamento térmico.",
   "emOutrasPalavras": "Aguentar firme, não vazar fogo e não passar calor."
  },
  {
   "tipo": "escolha",
   "assunto": "CMAR",
   "enunciado": "Qual o objetivo do CMAR?",
   "opcoes": [
    "Garantir que a estrutura não desabe durante o incêndio.",
    "Restringir a propagação do fogo e a geração de fumaça pelos acabamentos.",
    "Dimensionar a largura das saídas de emergência.",
    "Definir a distância de isolamento entre os prédios."
   ],
   "correta": 1,
   "resposta": "Restringir a propagação do fogo e a geração de fumaça pelos acabamentos.",
   "dica": "Fala dos materiais das superfícies.",
   "explicacao": "A NPT 010 estabelece condições para os materiais de acabamento e revestimento, para que restrinjam a propagação do fogo e o desenvolvimento de fumaça. Resistência da estrutura é assunto do TRRF.",
   "emOutrasPalavras": "É escolher piso, parede e forro que não espalhem fogo nem fumaça."
  },
  {
   "tipo": "escolha",
   "assunto": "CMAR",
   "enunciado": "Quando o material de revestimento é incombustível (Classe I):",
   "opcoes": [
    "é preciso apresentar dois laudos e uma ART.",
    "o material deve receber produto retardante.",
    "a edificação passa para a Tabela 6 do grupo.",
    "não é preciso apresentar ART do CMAR."
   ],
   "correta": 3,
   "resposta": "não é preciso apresentar ART do CMAR.",
   "dica": "Material que não queima não precisa de comprovação.",
   "explicacao": "Pelo item 6.3 da NPT 010, para material incombustível (Classe I) não há necessidade de ART do emprego de materiais de acabamento e revestimento.",
   "emOutrasPalavras": "Material que não queima dispensa a papelada.",
   "consulta": [
    {
     "doc": "npt010",
     "onde": "itens 5 e 6",
     "pag": 3
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "CMAR",
   "enunciado": "Qual destes é um material incombustível?",
   "opcoes": [
    "Concreto.",
    "Carpete.",
    "Espuma acústica.",
    "Forro de PVC."
   ],
   "correta": 0,
   "resposta": "Concreto.",
   "dica": "Pense em materiais minerais.",
   "explicacao": "São exemplos de incombustíveis: vidro, concreto, gesso, cerâmica, pedra natural, alvenaria e metais.",
   "emOutrasPalavras": "Concreto não pega fogo."
  },
  {
   "tipo": "escolha",
   "assunto": "CMAR",
   "enunciado": "Quem responde pela manutenção dos materiais de acabamento e revestimento?",
   "opcoes": [
    "O Corpo de Bombeiros, na vistoria anual.",
    "O fabricante do material, pela garantia.",
    "O proprietário ou responsável pelo uso da edificação.",
    "A prefeitura, pelo alvará de funcionamento."
   ],
   "correta": 2,
   "resposta": "O proprietário ou responsável pelo uso da edificação.",
   "dica": "A execução é do responsável técnico.",
   "explicacao": "Pela NPT 010, o controle cabe ao responsável técnico (ART, RRT ou TRT) e a manutenção, ao proprietário ou responsável pelo uso.",
   "emOutrasPalavras": "Quem instala responde pela escolha; quem usa cuida da manutenção."
  },
  {
   "tipo": "escolha",
   "assunto": "CMAR",
   "enunciado": "Qual a validade do documento de responsabilidade técnica do CMAR?",
   "opcoes": [
    "1 ano, renovado em toda vistoria.",
    "10 anos, sem exceção.",
    "5 anos, ou a validade do produto, se for menor.",
    "Indeterminada, vale enquanto o material existir."
   ],
   "correta": 2,
   "resposta": "5 anos, ou a validade do produto, se for menor.",
   "dica": "Está na NPA 001.",
   "explicacao": "Os registros de responsabilidade técnica de manutenção são exigidos a cada cinco anos; se o produto tiver validade menor, ela deve constar na ART ou RRT.",
   "emOutrasPalavras": "Vale 5 anos, a não ser que o produto vença antes."
  },
  {
   "tipo": "escolha",
   "assunto": "CMAR",
   "enunciado": "Cortinas de palco e forração de parede usadas como decoração em grandes áreas devem:",
   "opcoes": [
    "receber produto retardante conforme a NPT 010.",
    "ser retiradas durante os eventos noturnos.",
    "ser contadas como saída de emergência.",
    "ser apenas descontadas da área de população."
   ],
   "correta": 0,
   "resposta": "receber produto retardante conforme a NPT 010.",
   "dica": "São revestimentos decorativos combustíveis.",
   "explicacao": "Pela orientação técnica 001-13, elementos de decoração que ocupam grandes espaços devem receber retardante. Objetos não incorporados, como toalhas, entram na carga de incêndio.",
   "emOutrasPalavras": "Cortina grande de palco tem que ser tratada para não pegar fogo fácil."
  },
  {
   "tipo": "escolha",
   "assunto": "CMAR",
   "enunciado": "Por qual motivo o incêndio da Grenfell Tower (Londres, 2017) é citado na aula de CMAR?",
   "opcoes": [
    "A escada de emergência estava trancada.",
    "A estrutura de aço desabou em poucos minutos.",
    "Faltou água nos hidrantes do edifício.",
    "O fogo se espalhou pelo revestimento externo do prédio."
   ],
   "correta": 3,
   "resposta": "O fogo se espalhou pelo revestimento externo do prédio.",
   "dica": "Fala de material de revestimento.",
   "explicacao": "Em Grenfell o incêndio se propagou pelo revestimento da fachada (alumínio e polietileno), mostrando a importância do controle dos materiais.",
   "emOutrasPalavras": "O revestimento da fachada pegou fogo e levou o fogo para cima."
  },
  {
   "tipo": "escolha",
   "assunto": "Saídas: conceitos",
   "enunciado": "O que é saída de emergência?",
   "opcoes": [
    "Qualquer porta que dê para o corredor do pavimento.",
    "Caminho contínuo, protegido e sinalizado até a via pública ou espaço aberto.",
    "A escada usada pelos bombeiros para subir com equipamento.",
    "A área do térreo onde as pessoas aguardam o resgate."
   ],
   "correta": 1,
   "resposta": "Caminho contínuo, protegido e sinalizado até a via pública ou espaço aberto.",
   "dica": "É o caminho inteiro, do ponto mais distante até fora.",
   "explicacao": "A NPT 011 define saída de emergência como caminho contínuo, protegido e sinalizado, de qualquer ponto da edificação até a via pública ou espaço aberto, com garantia de integridade física.",
   "emOutrasPalavras": "É o caminho completo do seu lugar até a rua."
  },
  {
   "tipo": "escolha",
   "assunto": "Saídas: conceitos",
   "enunciado": "Qual a diferença entre local de segurança e local de relativa segurança?",
   "opcoes": [
    "O de segurança é a escada; o de relativa segurança é o corredor do pavimento.",
    "O de segurança fica fora da edificação; o de relativa segurança é interno e protegido por tempo limitado.",
    "O de segurança tem chuveiros; o de relativa segurança tem só extintores.",
    "Não há diferença, os dois termos são sinônimos na NPT 003."
   ],
   "correta": 1,
   "resposta": "O de segurança fica fora da edificação; o de relativa segurança é interno e protegido por tempo limitado.",
   "dica": "Um deles protege só por algum tempo.",
   "explicacao": "Local de segurança fica fora da edificação, sem perigo imediato. Local de relativa segurança é interno, protegido com TRRF e porta corta-fogo, por um período limitado.",
   "emOutrasPalavras": "Seguro é fora. Escada protegida é \"meio-seguro\" por um tempo."
  },
  {
   "tipo": "escolha",
   "assunto": "Saídas: conceitos",
   "enunciado": "Para quais locais a NPT 011 não se aplica, devendo ser usada a NPT 012?",
   "opcoes": [
    "F-6 com população acima de 500 pessoas.",
    "H-3 com mais de 100 leitos.",
    "Qualquer edificação acima de 60 m.",
    "F-3 e F-7 com população acima de 2.500 pessoas."
   ],
   "correta": 3,
   "resposta": "F-3 e F-7 com população acima de 2.500 pessoas.",
   "dica": "São estádios e eventos temporários grandes.",
   "explicacao": "A NPT 011 vale para todas as edificações, exceto as divisões F-3 (estádios, arenas) e F-7 (eventos temporários) com mais de 2.500 pessoas.",
   "emOutrasPalavras": "Estádio ou evento enorme: outra norma, a NPT 012."
  },
  {
   "tipo": "escolha",
   "assunto": "Saídas: conceitos",
   "enunciado": "Qual destas áreas pode ser excluída do cálculo de população?",
   "opcoes": [
    "Sanitários e vestiários.",
    "Salão de mesas de um restaurante.",
    "Sala de aula de uma escola.",
    "Área de vendas de uma loja."
   ],
   "correta": 0,
   "resposta": "Sanitários e vestiários.",
   "dica": "São áreas onde as pessoas não permanecem.",
   "explicacao": "O item 5.3.4 permite excluir sanitários, vestiários e elevadores, escadas (exceto F-3, F-6, F-7), aparelhos de academia, equipamentos fixos e mesas de jogos.",
   "emOutrasPalavras": "Banheiro não entra na conta de quantas pessoas cabem."
  },
  {
   "tipo": "escolha",
   "assunto": "Saídas: conceitos",
   "enunciado": "O que é a unidade de passagem?",
   "opcoes": [
    "A largura mínima de uma porta corta-fogo: 1,20 m.",
    "O número de pessoas que cabem em 1 m² de área.",
    "A largura mínima para uma fila de pessoas: 0,55 m.",
    "A distância máxima entre duas saídas: 10 m."
   ],
   "correta": 2,
   "resposta": "A largura mínima para uma fila de pessoas: 0,55 m.",
   "dica": "Pense em uma fila de gente passando.",
   "explicacao": "A unidade de passagem é a largura mínima para a passagem de um fluxo de pessoas, fixada em 0,55 m. A capacidade dela é quantas pessoas passam em 1 minuto.",
   "emOutrasPalavras": "É a largura de uma pessoa passando: 55 cm."
  },
  {
   "tipo": "escolha",
   "assunto": "Saídas: conceitos",
   "enunciado": "Como se arredonda o número de unidades de passagem (N = P/C)?",
   "opcoes": [
    "Para o inteiro mais próximo, para cima ou para baixo.",
    "Sempre para baixo, pois a norma é conservadora.",
    "Sempre para o inteiro imediatamente superior.",
    "Não se arredonda; usa-se o valor decimal."
   ],
   "correta": 2,
   "resposta": "Sempre para o inteiro imediatamente superior.",
   "dica": "Uma fração de pessoa ainda precisa passar.",
   "explicacao": "A NPT 011 manda arredondar N para o número inteiro imediatamente superior. Por exemplo, 8,09 vira 9.",
   "emOutrasPalavras": "Deu 8,1? São 9."
  },
  {
   "tipo": "escolha",
   "assunto": "Saídas: conceitos",
   "enunciado": "Uma escada é compartilhada por uma pré-escola e escritórios. Qual capacidade de passagem se usa?",
   "opcoes": [
    "A mais rigorosa, que é a da pré-escola.",
    "A dos escritórios, que têm mais área.",
    "A média entre as duas capacidades.",
    "A maior capacidade, para reduzir a largura."
   ],
   "correta": 0,
   "resposta": "A mais rigorosa, que é a da pré-escola.",
   "dica": "Crianças pequenas andam mais devagar.",
   "explicacao": "Em saída compartilhada usa-se a capacidade mais rigorosa (menor C). Para escadas, E-5 tem C = 22, contra 75 de D.",
   "emOutrasPalavras": "Vale a regra do mais lento: a das crianças.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 1",
     "pag": 41
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Saídas: conceitos",
   "enunciado": "Qual é a largura mínima das saídas (acessos, escadas, rampas, descargas) para as ocupações em geral?",
   "opcoes": [
    "0,80 m.",
    "1,65 m.",
    "2,20 m.",
    "1,20 m."
   ],
   "correta": 3,
   "resposta": "1,20 m.",
   "dica": "1,65 e 2,20 são para hospitais.",
   "explicacao": "A largura mínima geral é 1,20 m. Para H-2 e H-3 as escadas exigem 1,65 m, e as rampas de H-3, 2,20 m.",
   "emOutrasPalavras": "No geral, no mínimo 1,20 m."
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · População e unidades de passagem",
   "enunciado": "Pré-escola (E-5) com 150 m² de salas de aula. Qual a população?",
   "opcoes": [
    "30 pessoas.",
    "100 pessoas.",
    "150 pessoas.",
    "225 pessoas."
   ],
   "correta": 1,
   "resposta": "100 pessoas.",
   "dica": "E-5: uma pessoa por 1,5 m² de sala de aula.",
   "explicacao": "Pela Tabela 1 da NPT 011, E-5 tem 1 pessoa por 1,50 m² de sala de aula: 150 ÷ 1,5 = 100 pessoas.",
   "emOutrasPalavras": "150 dividido por 1,5: 100 crianças.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 1",
     "pag": 41
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · População e unidades de passagem",
   "enunciado": "Escritórios (D-1) com 550 m². Qual a população?",
   "opcoes": [
    "55 pessoas.",
    "Cerca de 78 pessoas.",
    "110 pessoas.",
    "367 pessoas."
   ],
   "correta": 1,
   "resposta": "Cerca de 78 pessoas.",
   "dica": "D: uma pessoa por 7 m².",
   "explicacao": "Pela Tabela 1, D tem 1 pessoa por 7,0 m²: 550 ÷ 7 ≈ 78 pessoas.",
   "emOutrasPalavras": "550 dividido por 7: umas 78 pessoas.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 1",
     "pag": 41
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · População e unidades de passagem",
   "enunciado": "Pavimento com 178 pessoas (pré-escola e escritórios) usa uma escada compartilhada com C = 22. Quantas U.P. são necessárias?",
   "opcoes": [
    "8 U.P.",
    "3 U.P.",
    "2 U.P.",
    "9 U.P."
   ],
   "correta": 3,
   "resposta": "9 U.P.",
   "dica": "N = P ÷ C, arredondando para cima.",
   "explicacao": "N = 178 ÷ 22 = 8,09. Arredondando para o inteiro superior, N = 9 unidades de passagem (cerca de 4,95 m).",
   "emOutrasPalavras": "178 dividido por 22 dá 8 e pouco: 9 U.P.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 1",
     "pag": 41
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · População e unidades de passagem",
   "enunciado": "Comércio de doces (C-2) com 90 m². Qual a população?",
   "opcoes": [
    "18 pessoas.",
    "9 pessoas.",
    "13 pessoas.",
    "90 pessoas."
   ],
   "correta": 0,
   "resposta": "18 pessoas.",
   "dica": "C: uma pessoa por 5 m².",
   "explicacao": "Pela Tabela 1, comércio tem 1 pessoa por 5,0 m² de área: 90 ÷ 5 = 18 pessoas. Com C = 100 nas portas, basta 1 U.P.",
   "emOutrasPalavras": "90 dividido por 5: 18 pessoas.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 1",
     "pag": 41
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · População e unidades de passagem",
   "enunciado": "Igreja (F-2) com 18 bancos de 10 m cada. Pela nota O, qual a população?",
   "opcoes": [
    "180 pessoas.",
    "18 pessoas.",
    "360 pessoas.",
    "720 pessoas."
   ],
   "correta": 2,
   "resposta": "360 pessoas.",
   "dica": "Bancos: uma pessoa por 0,50 m linear.",
   "explicacao": "Pela nota O, assento tipo banco conta 1 pessoa por 0,50 m linear: 10 ÷ 0,5 = 20 pessoas por banco × 18 = 360 pessoas.",
   "emOutrasPalavras": "Cada banco de 10 m senta 20. 18 bancos: 360.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 1",
     "pag": 41
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · População e unidades de passagem",
   "enunciado": "A igreja de 360 pessoas tem C = 100 nas portas. Quantas U.P. de porta são necessárias?",
   "opcoes": [
    "3 U.P.",
    "36 U.P.",
    "4 U.P.",
    "2 U.P."
   ],
   "correta": 2,
   "resposta": "4 U.P.",
   "dica": "N = P ÷ C, para cima.",
   "explicacao": "N = 360 ÷ 100 = 3,6, que arredonda para 4 unidades de passagem.",
   "emOutrasPalavras": "360 dividido por 100 dá 3,6: 4 U.P.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 1",
     "pag": 41
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · População e unidades de passagem",
   "enunciado": "Salão de restaurante (F-8) de 30 m × 12 m. Qual a população?",
   "opcoes": [
    "360 pessoas.",
    "120 pessoas.",
    "51 pessoas.",
    "720 pessoas."
   ],
   "correta": 0,
   "resposta": "360 pessoas.",
   "dica": "F-8: uma pessoa por m².",
   "explicacao": "A área é 30 × 12 = 360 m². F-8 tem 1 pessoa por 1,0 m²: 360 pessoas.",
   "emOutrasPalavras": "360 m², uma pessoa por metro: 360 pessoas.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 1",
     "pag": 41
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · População e unidades de passagem",
   "enunciado": "Indústria de papel (I-2) com 950 m² de produção. Qual a população dessa área?",
   "opcoes": [
    "32 pessoas.",
    "136 pessoas.",
    "190 pessoas.",
    "95 pessoas."
   ],
   "correta": 3,
   "resposta": "95 pessoas.",
   "dica": "Grupo I: uma pessoa por 10 m².",
   "explicacao": "Pela Tabela 1, o grupo I tem 1 pessoa por 10,0 m²: 950 ÷ 10 = 95 pessoas. O escritório administrativo é calculado à parte, como D.",
   "emOutrasPalavras": "950 dividido por 10: 95 pessoas.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 1",
     "pag": 41
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · População e unidades de passagem",
   "enunciado": "Estacionamento (G-2) com 56 vagas. Qual a população?",
   "opcoes": [
    "56 pessoas.",
    "1 pessoa.",
    "14 pessoas.",
    "2 pessoas."
   ],
   "correta": 1,
   "resposta": "1 pessoa.",
   "dica": "G-1 e G-2: uma pessoa por 40 vagas.",
   "explicacao": "Pela Tabela 1, G-1 e G-2 têm 1 pessoa por 40 vagas de veículo: 56 ÷ 40 = 1,4. O exercício da aula considerou 1 pessoa, com 1 U.P.",
   "emOutrasPalavras": "Estacionamento quase não tem gente: 1 pessoa a cada 40 vagas.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 1",
     "pag": 41
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · População e unidades de passagem",
   "enunciado": "Na cozinha de um restaurante, como se calcula a população?",
   "opcoes": [
    "Como F-8: uma pessoa por 1 m².",
    "Como grupo D: uma pessoa por 7 m².",
    "Como J: uma pessoa por 30 m².",
    "Não se calcula, pois é área técnica."
   ],
   "correta": 1,
   "resposta": "Como grupo D: uma pessoa por 7 m².",
   "dica": "Veja a nota F da Tabela 1.",
   "explicacao": "A nota F diz que cozinhas e áreas de apoio têm ocupação como o grupo D, uma pessoa por 7,0 m².",
   "emOutrasPalavras": "Cozinha conta como escritório: 1 pessoa a cada 7 m².",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 1",
     "pag": 41
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Portas e acessos",
   "enunciado": "A partir de quantas pessoas as portas devem abrir no sentido da fuga?",
   "opcoes": [
    "Mais de 10 pessoas.",
    "Mais de 200 pessoas.",
    "Mais de 500 pessoas.",
    "Mais de 50 pessoas."
   ],
   "correta": 3,
   "resposta": "Mais de 50 pessoas.",
   "dica": "É o primeiro limite da regra de portas.",
   "explicacao": "O item 5.5.4.1 exige abertura no sentido do trânsito de saída para rotas com mais de 50 pessoas e salas com capacidade acima de 50.",
   "emOutrasPalavras": "Mais de 50 pessoas: porta abre para fora."
  },
  {
   "tipo": "escolha",
   "assunto": "Portas e acessos",
   "enunciado": "Quando a porta deve ter ferragem antipânico?",
   "opcoes": [
    "Em salas e locais de reunião com mais de 200 pessoas.",
    "Em qualquer porta com mais de 50 pessoas.",
    "Somente em hospitais e clínicas com internação.",
    "Em portas com mais de 1,20 m de largura."
   ],
   "correta": 0,
   "resposta": "Em salas e locais de reunião com mais de 200 pessoas.",
   "dica": "É o segundo limite da regra de portas.",
   "explicacao": "Pelo item 5.5.4.5, salas com mais de 200 pessoas e rotas de locais de reunião com mais de 200 pessoas exigem ferragem antipânico (NBR 11785).",
   "emOutrasPalavras": "Mais de 200 pessoas: barra antipânico."
  },
  {
   "tipo": "escolha",
   "assunto": "Portas e acessos",
   "enunciado": "Uma porta corta-fogo de 0,80 m de vão-luz vale quantas unidades de passagem?",
   "opcoes": [
    "2 U.P.",
    "1,5 U.P.",
    "1 U.P.",
    "Nenhuma, é estreita demais."
   ],
   "correta": 2,
   "resposta": "1 U.P.",
   "dica": "Para porta corta-fogo a norma fixa valores.",
   "explicacao": "Pela NPT 011: PCF de 0,80 m vale 1 U.P.; 1,0 m vale 2; 1,5 m (duas folhas) vale 3; 2,0 m (duas folhas) vale 4.",
   "emOutrasPalavras": "Porta corta-fogo de 80 cm: uma fila."
  },
  {
   "tipo": "escolha",
   "assunto": "Portas e acessos",
   "enunciado": "Qual a altura mínima de vão-luz das portas das saídas de emergência?",
   "opcoes": [
    "1,80 m.",
    "2,50 m.",
    "2,0 m.",
    "2,10 m."
   ],
   "correta": 2,
   "resposta": "2,0 m.",
   "dica": "Para porta corta-fogo, há também um máximo de 2,30 m.",
   "explicacao": "Pelo item 5.5.4.2, portas comuns e corta-fogo têm altura mínima de vão-luz de 2,0 m. As corta-fogo têm máximo de 2,30 m.",
   "emOutrasPalavras": "Porta de fuga tem pelo menos 2 metros de altura."
  },
  {
   "tipo": "escolha",
   "assunto": "Portas e acessos",
   "enunciado": "Um local com 150 pessoas pode usar porta de correr na rota de fuga?",
   "opcoes": [
    "Sim, desde que fique aberta durante o funcionamento.",
    "Não, porta de correr é sempre proibida.",
    "Sim, mesmo trancada, se houver um segurança.",
    "Não, só é permitida até 20 pessoas."
   ],
   "correta": 0,
   "resposta": "Sim, desde que fique aberta durante o funcionamento.",
   "dica": "O limite para porta de correr é 200 pessoas.",
   "explicacao": "O item 5.5.4.1.1 admite porta de correr em locais com até 200 pessoas; acima de 50, ela deve permanecer aberta durante o funcionamento.",
   "emOutrasPalavras": "Até 200 pode, mas com mais de 50 tem que ficar aberta."
  },
  {
   "tipo": "escolha",
   "assunto": "Portas e acessos",
   "enunciado": "Qual o pé-direito mínimo dos acessos (corredores) das saídas de emergência?",
   "opcoes": [
    "2,10 m em todo o corredor, sem exceções.",
    "3,00 m, sem obstáculo nenhum no teto.",
    "2,00 m, igual à altura das portas.",
    "2,50 m, admitindo 2,10 m sob vigas e vergas."
   ],
   "correta": 3,
   "resposta": "2,50 m, admitindo 2,10 m sob vigas e vergas.",
   "dica": "Há um valor geral e outro para obstáculos.",
   "explicacao": "Os acessos devem ter pé-direito mínimo de 2,50 m, com exceção de vigas, vergas e similares, cuja altura livre mínima é 2,10 m.",
   "emOutrasPalavras": "Corredor com 2,5 m de altura; embaixo de viga, 2,1 m."
  },
  {
   "tipo": "escolha",
   "assunto": "Portas e acessos",
   "enunciado": "Uma porta que abre para o corredor de fuga pode reduzir a passagem para no mínimo:",
   "opcoes": [
    "0,55 m, que é uma unidade de passagem.",
    "1,20 m e metade da largura calculada.",
    "0,80 m, a largura de uma porta comum.",
    "Não há limite enquanto a porta estiver aberta."
   ],
   "correta": 1,
   "resposta": "1,20 m e metade da largura calculada.",
   "dica": "Há dois limites ao mesmo tempo.",
   "explicacao": "A NPT 011 exige que, com a porta aberta, o acesso mantenha sempre mais de 1,20 m e mais de 50% da largura calculada.",
   "emOutrasPalavras": "A porta aberta não pode deixar menos de 1,20 m nem menos da metade do corredor."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "Qual a altura permitida para os degraus de uma escada de emergência?",
   "opcoes": [
    "Entre 12 cm e 15 cm.",
    "Entre 16 cm e 18 cm.",
    "Entre 18 cm e 22 cm.",
    "Qualquer altura, se forem todos iguais."
   ],
   "correta": 1,
   "resposta": "Entre 16 cm e 18 cm.",
   "dica": "Junto com a fórmula de Blondel.",
   "explicacao": "Pelo item 5.7.3.1, a altura (h) dos degraus fica entre 16 e 18 cm, e a largura (b) segue a fórmula de Blondel: 63 ≤ 2h + b ≤ 64 cm.",
   "emOutrasPalavras": "Degrau de 16 a 18 cm de altura."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "Um degrau tem 17 cm de altura. Pela fórmula de Blondel, a largura do piso deve ficar entre:",
   "opcoes": [
    "25 e 26 cm.",
    "34 e 35 cm.",
    "46 e 47 cm.",
    "29 e 30 cm."
   ],
   "correta": 3,
   "resposta": "29 e 30 cm.",
   "dica": "63 ≤ 2h + b ≤ 64.",
   "explicacao": "2h = 34 cm. Para 63 ≤ 34 + b ≤ 64, b fica entre 29 e 30 cm.",
   "emOutrasPalavras": "Dobra a altura (34) e completa até 63 ou 64: piso de 29 a 30 cm."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "Qual a altura máxima a ser vencida entre dois patamares de uma escada?",
   "opcoes": [
    "3,70 m.",
    "2,50 m.",
    "5,00 m.",
    "1,80 m."
   ],
   "correta": 0,
   "resposta": "3,70 m.",
   "dica": "Acima disso, é preciso um patamar intermediário.",
   "explicacao": "O item 5.7.1 limita a altura entre dois patamares a 3,7 m. O mesmo vale para as rampas.",
   "emOutrasPalavras": "No máximo 3,7 m de subida sem descanso."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "Qual a altura do corrimão?",
   "opcoes": [
    "Entre 1,05 m e 1,30 m.",
    "Entre 0,60 m e 0,70 m.",
    "Entre 0,80 m e 0,92 m.",
    "Exatamente 1,00 m."
   ],
   "correta": 2,
   "resposta": "Entre 0,80 m e 0,92 m.",
   "dica": "Na altura da mão de um adulto.",
   "explicacao": "Pela NPT 011, o corrimão fica entre 0,80 e 0,92 m, contínuo e dos dois lados. Em rampas, há duas alturas: 0,92 e 0,70 m.",
   "emOutrasPalavras": "Corrimão na altura da mão: 80 a 92 cm."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "A partir de qual desnível é obrigatório o guarda-corpo?",
   "opcoes": [
    "Desnível maior que 1,00 m.",
    "Desnível maior que 3,70 m.",
    "Desnível maior que 0,19 m.",
    "Apenas em sacadas acima do térreo."
   ],
   "correta": 2,
   "resposta": "Desnível maior que 0,19 m.",
   "dica": "É pouco mais que um degrau.",
   "explicacao": "O item 5.8.1.1 exige paredes ou guardas em ambos os lados sempre que houver desnível maior que 0,19 m.",
   "emOutrasPalavras": "Mais de 19 cm de altura já precisa de proteção."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "Qual a altura mínima do guarda-corpo, como regra geral?",
   "opcoes": [
    "1,05 m.",
    "0,92 m.",
    "0,80 m.",
    "1,30 m."
   ],
   "correta": 0,
   "resposta": "1,05 m.",
   "dica": "0,92 e 1,30 são exceções.",
   "explicacao": "A regra é 1,05 m. Pode cair para 0,92 m em escada interna com vão de até 15 cm e deve subir para 1,30 m em escada externa a mais de 12 m.",
   "emOutrasPalavras": "Guarda-corpo: no mínimo 1,05 m."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "Uma guarda vazada (grade) deve ter aberturas que:",
   "opcoes": [
    "deixem passar a mão, para servir de apoio.",
    "sejam maiores que 30 cm, para ventilar.",
    "não tenham nenhum limite de tamanho.",
    "não deixem passar uma esfera de 15 cm."
   ],
   "correta": 3,
   "resposta": "não deixem passar uma esfera de 15 cm.",
   "dica": "É para evitar que uma criança passe.",
   "explicacao": "Pelo item 5.8.1.4, as guardas vazadas não podem permitir a passagem de uma esfera de 0,15 m, nem ter saliências que enganchem roupas.",
   "emOutrasPalavras": "Não pode passar uma bola de 15 cm pela grade."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "Uma escada com mais de 2,20 m de largura deve ter:",
   "opcoes": [
    "porta corta-fogo no patamar.",
    "corrimão intermediário.",
    "degraus mais altos que 18 cm.",
    "rampa no lugar dos degraus."
   ],
   "correta": 1,
   "resposta": "corrimão intermediário.",
   "dica": "Para que todos alcancem um apoio.",
   "explicacao": "Pelo item 5.8.4.1, escadas com mais de 2,2 m de largura devem ter corrimão intermediário, com divisões entre 1,10 m e 1,80 m.",
   "emOutrasPalavras": "Escada muito larga precisa de corrimão no meio."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "A partir de qual inclinação o piso já é considerado rampa?",
   "opcoes": [
    "1%.",
    "5%.",
    "8,33%.",
    "12,5%."
   ],
   "correta": 1,
   "resposta": "5%.",
   "dica": "É um valor baixo.",
   "explicacao": "Pelo item 5.6.3.4, 5% de inclinação no piso já caracteriza rampa.",
   "emOutrasPalavras": "Inclinou 5%, já é rampa."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "Qual a declividade máxima das rampas em hospitais (H-2, H-3) e escolas especiais (E-6)?",
   "opcoes": [
    "10%.",
    "12,5%.",
    "15%.",
    "8,33%."
   ],
   "correta": 3,
   "resposta": "8,33%.",
   "dica": "É a mais suave de todas.",
   "explicacao": "Externas têm no máximo 10%; internas variam entre 10% e 12,5% conforme o grupo; E-6, H-2 e H-3 têm no máximo 8,33%.",
   "emOutrasPalavras": "Hospital: rampa bem suave, 8,33%."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "Qual destas regras vale para rampas de saída?",
   "opcoes": [
    "Não podem terminar em degraus ou soleiras.",
    "Podem ter portas em qualquer ponto da inclinação.",
    "Devem sempre preceder um lanço de escada.",
    "Dispensam corrimão quando são externas."
   ],
   "correta": 0,
   "resposta": "Não podem terminar em degraus ou soleiras.",
   "dica": "Pense em quem usa cadeira de rodas.",
   "explicacao": "Rampas não podem terminar em degraus ou soleiras, as portas só ficam em patamares planos e a rampa pode suceder uma escada na descida, mas não precedê-la.",
   "emOutrasPalavras": "Rampa não pode acabar em degrau."
  },
  {
   "tipo": "escolha",
   "assunto": "Escadas, guardas e rampas",
   "enunciado": "Quando um mezanino passa a ser considerado andar?",
   "opcoes": [
    "Quando tem mais de 10 pessoas.",
    "Quando tem mais de 3,7 m de altura.",
    "Quando tem mais de 1/3 da área do andar.",
    "Quando tem escada de alvenaria."
   ],
   "correta": 2,
   "resposta": "Quando tem mais de 1/3 da área do andar.",
   "dica": "É uma fração da área.",
   "explicacao": "Pela NPT 003, mezanino é pavimento que subdivide parcialmente um andar; se tiver área maior que 1/3 do andar, é considerado andar.",
   "emOutrasPalavras": "Passou de um terço da área, vira andar."
  },
  {
   "tipo": "escolha",
   "assunto": "Tipos de escada e distâncias",
   "enunciado": "O que caracteriza a escada PF (à prova de fumaça)?",
   "opcoes": [
    "Ausência de paredes e de portas corta-fogo.",
    "Ventilação mecânica que pressuriza a escada.",
    "Antecâmara ventilada e portas corta-fogo P60.",
    "Estar do lado de fora, com laterais abertas."
   ],
   "correta": 2,
   "resposta": "Antecâmara ventilada e portas corta-fogo P60.",
   "dica": "Tem um ambiente antes da escada.",
   "explicacao": "A PF tem paredes TRRF 2 h, antecâmara com dutos ou balcão e portas P60 na escada e na antecâmara. A pressurizada é a PFP e a aberta externa é a EAE.",
   "emOutrasPalavras": "PF tem uma antecâmara antes da escada para segurar a fumaça."
  },
  {
   "tipo": "escolha",
   "assunto": "Tipos de escada e distâncias",
   "enunciado": "O que caracteriza a escada EP (enclausurada protegida)?",
   "opcoes": [
    "Paredes TRRF 2 h, porta P90 e janelas de ventilação.",
    "Antecâmara com dutos de entrada e saída de ar.",
    "Nenhuma parede resistente ao fogo.",
    "Ventilação mecânica com pressão positiva."
   ],
   "correta": 0,
   "resposta": "Paredes TRRF 2 h, porta P90 e janelas de ventilação.",
   "dica": "É fechada, mas sem antecâmara.",
   "explicacao": "A EP tem paredes com TRRF de 2 h, portas corta-fogo P90 e janelas de ventilação afastadas de outras aberturas.",
   "emOutrasPalavras": "Escada fechada com porta corta-fogo, sem antecâmara."
  },
  {
   "tipo": "escolha",
   "assunto": "Tipos de escada e distâncias",
   "enunciado": "Em edificação com várias divisões, como se escolhe o tipo de escada (Tabela 3)?",
   "opcoes": [
    "Pela divisão com maior área, ignorando a altura.",
    "Sempre pela ocupação do pavimento térreo.",
    "Pela média das exigências de todas as divisões.",
    "Pela divisão mais rigorosa e pela altura em que ela está."
   ],
   "correta": 3,
   "resposta": "Pela divisão mais rigorosa e pela altura em que ela está.",
   "dica": "Cruze cada divisão com a sua altura.",
   "explicacao": "O tipo de escada considera a divisão e a altura que ela ocupa. Faz-se a verificação para cada divisão e vale a de maior rigor (item 5.5.3.1).",
   "emOutrasPalavras": "Vê cada uso no andar em que está e fica com a exigência mais dura."
  },
  {
   "tipo": "escolha",
   "assunto": "Tipos de escada e distâncias",
   "enunciado": "Quando é exigido elevador de emergência na maioria das edificações?",
   "opcoes": [
    "Acima de 12 m de altura.",
    "Acima de 60 m de altura.",
    "Acima de 30 m de altura.",
    "Acima de 120 m de altura."
   ],
   "correta": 1,
   "resposta": "Acima de 60 m de altura.",
   "dica": "Para A-2/A-3 o limite é 80 m.",
   "explicacao": "Exige-se elevador de emergência acima de 60 m; em A-2 e A-3, acima de 80 m; em H-2 e H-3, acima de 12 m.",
   "emOutrasPalavras": "Prédio com mais de 60 m precisa de elevador de emergência."
  },
  {
   "tipo": "escolha",
   "assunto": "Tipos de escada e distâncias",
   "enunciado": "O que é a área de refúgio?",
   "opcoes": [
    "Área externa onde a população se reúne após sair.",
    "Parte do pavimento separada por parede e porta corta-fogo, com acesso a escada.",
    "Sala de controle onde fica a central de alarme.",
    "Antecâmara que antecede a escada PF."
   ],
   "correta": 1,
   "resposta": "Parte do pavimento separada por parede e porta corta-fogo, com acesso a escada.",
   "dica": "É usada temporariamente.",
   "explicacao": "A área de refúgio é parte do pavimento separada por paredes e portas corta-fogo, cada lado com acesso a uma escada ou rampa. É obrigatória em H-2 acima de 12 m e H-3 acima de 6 m.",
   "emOutrasPalavras": "É um pedaço seguro do andar para esperar o resgate."
  },
  {
   "tipo": "escolha",
   "assunto": "Tipos de escada e distâncias",
   "enunciado": "Quando a área em pilotis pode ser usada como estacionamento na descarga?",
   "opcoes": [
    "Sempre, desde que tenha sinalização de emergência.",
    "Nunca, em nenhuma situação.",
    "Apenas em hospitais com área de refúgio.",
    "Escada NE, altura até 12 m e faixa livre de 2,20 m."
   ],
   "correta": 3,
   "resposta": "Escada NE, altura até 12 m e faixa livre de 2,20 m.",
   "dica": "A regra é não ser estacionamento, mas há exceção.",
   "explicacao": "Pelo item 5.11.1.4, pilotis não deve ser estacionamento, exceto quando a escada exigida for NE, a altura for até 12 m e houver espaço livre de 2,20 m de largura, desimpedido.",
   "emOutrasPalavras": "Só pode se o prédio for baixo, de escada comum, e tiver uma faixa livre de 2,20 m."
  },
  {
   "tipo": "escolha",
   "assunto": "Tipos de escada e distâncias",
   "enunciado": "Qual o efeito de não apresentar leiaute definido em planta na distância máxima a percorrer?",
   "opcoes": [
    "Reduz as distâncias em 30% (Tabela 2A).",
    "Aumenta as distâncias em 50%.",
    "Não muda nada nas distâncias.",
    "Obriga ter mais de uma saída."
   ],
   "correta": 0,
   "resposta": "Reduz as distâncias em 30% (Tabela 2A).",
   "dica": "Sem leiaute, a norma fica mais conservadora.",
   "explicacao": "Pela nota B da Tabela 2, sem leiaute definido as distâncias são reduzidas em 30%, conforme a Tabela 2A. O aumento de 50% é para controle de fumaça.",
   "emOutrasPalavras": "Sem planta com os móveis: 30% a menos de distância.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 2A",
     "pag": 46
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Tipos de escada e distâncias",
   "enunciado": "Locais F-6 (boates) com mais de 200 pessoas devem ter:",
   "opcoes": [
    "uma saída única com barra antipânico.",
    "escada PF em qualquer altura.",
    "pelo menos duas saídas, afastadas 10 m entre si.",
    "elevador de emergência a partir do térreo."
   ],
   "correta": 2,
   "resposta": "pelo menos duas saídas, afastadas 10 m entre si.",
   "dica": "Uma saída só pode ficar bloqueada.",
   "explicacao": "E-6, F-3, F-5, F-6, F-7, F-11 e H-3 com mais de 200 pessoas devem ter no mínimo duas saídas, de preferência em paredes distintas, com trajeto mínimo de 10 m entre elas.",
   "emOutrasPalavras": "Boate cheia: duas saídas, uma longe da outra."
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Escadas e distâncias",
   "enunciado": "Edifício de escritórios (D-1) com 12 m de altura. Qual tipo de escada a Tabela 3 exige?",
   "opcoes": [
    "EP (enclausurada protegida).",
    "PF (à prova de fumaça).",
    "NE (não enclausurada).",
    "PFP (pressurizada)."
   ],
   "correta": 2,
   "resposta": "NE (não enclausurada).",
   "dica": "D na faixa de 6 a 12 m.",
   "explicacao": "Na Tabela 3, o grupo D na faixa de 6 a 12 m exige escada NE. EP só a partir de 12 m.",
   "emOutrasPalavras": "Escritório de 12 m: escada comum.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 3",
     "pag": 47
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Escadas e distâncias",
   "enunciado": "O mesmo escritório de 12 m tem um restaurante (F-8) no último pavimento. Qual escada é exigida?",
   "opcoes": [
    "EP (enclausurada protegida).",
    "NE (não enclausurada).",
    "PF (à prova de fumaça).",
    "EAE (aberta externa)."
   ],
   "correta": 0,
   "resposta": "EP (enclausurada protegida).",
   "dica": "Verifique o F-8 na altura em que ele está.",
   "explicacao": "F-8 na faixa de 6 a 12 m exige EP, mais rigorosa que a NE do grupo D. Vale a exigência mais rigorosa para a edificação.",
   "emOutrasPalavras": "O restaurante lá em cima \"puxa\" a escada para EP.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 3",
     "pag": 47
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Escadas e distâncias",
   "enunciado": "E se o restaurante (F-8) desse escritório de 12 m ficar no térreo?",
   "opcoes": [
    "Passa a ser EP, pois o F-8 sempre exige EP.",
    "Passa a ser PF, pois há duas divisões.",
    "Passa a ser EAE, por estar no térreo.",
    "Continua NE, pois o F-8 está abaixo de 6 m."
   ],
   "correta": 3,
   "resposta": "Continua NE, pois o F-8 está abaixo de 6 m.",
   "dica": "A altura que importa é a da divisão.",
   "explicacao": "A verificação cruza cada divisão com a altura que ela ocupa. F-8 no térreo (H ≤ 6 m) exige NE, assim como o grupo D a 12 m.",
   "emOutrasPalavras": "Restaurante no térreo não muda nada: escada comum.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 3",
     "pag": 47
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Escadas e distâncias",
   "enunciado": "Prédio residencial (A-2) de 24,5 m. Qual escada a Tabela 3 exige?",
   "opcoes": [
    "NE (não enclausurada).",
    "EP (enclausurada protegida).",
    "PF (à prova de fumaça).",
    "Não precisa de escada de emergência."
   ],
   "correta": 1,
   "resposta": "EP (enclausurada protegida).",
   "dica": "A-2 na faixa de 12 a 30 m.",
   "explicacao": "Pela Tabela 3, A-2 com 12 < H ≤ 30 m exige EP; acima de 30 m, PF.",
   "emOutrasPalavras": "Apartamento de 24,5 m: escada enclausurada protegida.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 3",
     "pag": 47
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Escadas e distâncias",
   "enunciado": "Loja de departamentos (C-2) com 20 m de altura. Qual escada é exigida?",
   "opcoes": [
    "EP (enclausurada protegida).",
    "PF (à prova de fumaça).",
    "NE (não enclausurada).",
    "EAE (aberta externa)."
   ],
   "correta": 1,
   "resposta": "PF (à prova de fumaça).",
   "dica": "C-2 é mais exigente que C-1.",
   "explicacao": "Na Tabela 3, C-2 na faixa de 12 a 30 m exige PF, enquanto C-1 exige EP.",
   "emOutrasPalavras": "Loja grande e alta: escada à prova de fumaça.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 3",
     "pag": 47
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Escadas e distâncias",
   "enunciado": "Escritório, saída única, sem chuveiros e sem detecção. Qual a distância máxima a percorrer nos andares acima do térreo?",
   "opcoes": [
    "40 m.",
    "45 m.",
    "21 m.",
    "30 m."
   ],
   "correta": 3,
   "resposta": "30 m.",
   "dica": "No piso de descarga é 40 m.",
   "explicacao": "Pela Tabela 2, para C, D, E, F, H com saída única, sem chuveiros e sem detecção: 40 m no piso de descarga e 30 m nos demais andares.",
   "emOutrasPalavras": "Nos andares de cima, no máximo 30 m até a escada.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 2",
     "pag": 44
    }
   ]
  },
  {
   "tipo": "escolha",
   "assunto": "Exercício · Escadas e distâncias",
   "enunciado": "No mesmo escritório (30 m nos andares), a planta não tem leiaute definido. A distância passa a ser:",
   "opcoes": [
    "21 m.",
    "30 m.",
    "39 m.",
    "45 m."
   ],
   "correta": 0,
   "resposta": "21 m.",
   "dica": "Reduza 30%.",
   "explicacao": "Sem leiaute, aplica-se a Tabela 2A, com redução de 30%: 30 × 0,7 = 21 m.",
   "emOutrasPalavras": "Tira 30% de 30: 21 m.",
   "consulta": [
    {
     "doc": "npt011",
     "onde": "Tabela 2A",
     "pag": 46
    }
   ]
  }
 ]
};
