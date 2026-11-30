window.AULAS.push({
  id: "psicofarmacologia",
  titulo: "Psicofarmacologia",
  disciplina: "Farmacologia Aplicada à Saúde Mental",
  descricao:
    "Revisão completa sobre Sistema Nervoso, Farmacocinética e Farmacodinâmica, Neurotransmissores, as 4 classes de psicofármacos e os casos da Dinâmica Rápida.",
  materialOrigem: "PSICOFARMACOLOGIA (1).pdf (32 slides)",
  blocos: [
    {
      id: "bloco-1",
      titulo: "Sistema Nervoso & Farmacologia",
      sigla: "Bloco 1",
      descricao: "SNC, SNP, SNA, Farmacodinâmica e Farmacocinética (ADME)"
    },
    {
      id: "bloco-2",
      titulo: "Neurotransmissores",
      sigla: "Bloco 2",
      descricao: "Sinapse, Glutamato, GABA, Dopamina, Serotonina, Noradrenalina, Acetilcolina e Endorfinas"
    },
    {
      id: "bloco-3",
      titulo: "Classes de Psicofármacos",
      sigla: "Bloco 3",
      descricao: "Benzodiazepínicos, Antidepressivos, Estabilizadores de Humor e Antipsicóticos"
    },
    {
      id: "bloco-4",
      titulo: "Dinâmica Rápida",
      sigla: "Bloco 4",
      descricao: "Casos clínicos abertos dos slides 30 a 32 para debate com a turma"
    }
  ],
  questoes: [
    // =========================================================================
    // BLOCO 1 — SISTEMA NERVOSO & FARMACOLOGIA (5 questões)
    // =========================================================================
    {
      id: "q1",
      blocoId: "bloco-1",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slides 2 e 3",
      enunciado:
        "Na abertura da aula, vimos que o termo psicofarmacologia une as palavras gregas psykhē e phármakon. Qual alternativa define corretamente o objeto de estudo dessa ciência?",
      dica:
        "Lembre-se do foco principal dos psicofármacos: qual divisão do sistema nervoso eles atingem preferencialmente e quais funções alteram?",
      alternativas: [
        "Estuda os efeitos dos medicamentos preferencialmente no Sistema Nervoso Central (SNC) e como eles alteram o humor, a cognição, o comportamento e as funções mentais.",
        "Estuda exclusivamente os medicamentos que atuam nos músculos esqueléticos e nas articulações periféricas para aliviar dores físicas.",
        "Avalia apenas os exames laboratoriais de hormônios da tireoide, sem relação direta com o funcionamento do sistema nervoso.",
        "Trata somente de intervenções psicoterápicas verbais, excluindo o uso de medicamentos no cuidado ao paciente."
      ],
      correta: 0,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "A psicofarmacologia estuda medicamentos que agem preferencialmente no Sistema Nervoso Central (SNC), modificando humor, cognição, comportamento e funções mentais."
        },
        {
          titulo: "Na prática clínica (Enfermagem e Farmácia)",
          texto:
            "A palavra 'preferencialmente' importa muito: embora o alvo principal seja o SNC, esses medicamentos também podem provocar efeitos periféricos (como boca seca, sonolência ou alterações gastrointestinais), exigindo observação ativa da equipe."
        }
      ]
    },
    {
      id: "q2",
      blocoId: "bloco-1",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slides 4 a 6",
      enunciado:
        "Ao revisar a organização anatômica do sistema nervoso, qual alternativa identifica corretamente os componentes e a função do Sistema Nervoso Periférico (SNP)?",
      dica:
        "Pense na diferença entre a 'central de comando' (no crânio e na coluna) e a 'rede de comunicação' que liga essa central ao restante do corpo.",
      alternativas: [
        "É formado pelo encéfalo e pela medula espinal, sendo a central de comando responsável pelo processamento e tomada de decisões.",
        "É formado por nervos e gânglios, funcionando como uma rede de comunicação que conecta o SNC a todas as partes do corpo, levando e trazendo informações.",
        "É composto apenas pela medula espinal, atuando exclusivamente no controle da frequência cardíaca.",
        "É formado apenas pelos receptores cerebrais que armazenam neurotransmissores no córtex."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "O Sistema Nervoso Periférico (SNP) é composto por nervos e gânglios e funciona como a rede de comunicação que liga o SNC a todo o corpo, levando e trazendo informações."
        },
        {
          titulo: "Resumo para não confundir na prova",
          texto:
            "SNC = Encéfalo + Medula Espinal (eixo do corpo: crânio e coluna vertebral; central de comando). SNP = Nervos + Gânglios (rede de cabos de comunicação)."
        }
      ]
    },
    {
      id: "q3",
      blocoId: "bloco-1",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slide 7",
      enunciado:
        "Um paciente dá entrada no pronto-atendimento muito assustado após um susto intenso, apresentando ativação típica do Sistema Nervoso Simpático (resposta de estresse / luta ou fuga). Qual conjunto de reações fisiológicas é esperado nesse momento?",
      dica:
        "Imagine o corpo precisando fugir de um perigo agora: ele precisa de mais ar nos pulmões, coração bombeando forte e pupilas abertas — não de fazer digestão.",
      alternativas: [
        "Contração da pupila, diminuição dos batimentos cardíacos, aumento da salivação e aumento do peristaltismo.",
        "Dilatação da pupila, aumento dos batimentos cardíacos, broncoconstrição e estímulo intenso da salivação.",
        "Dilatação da pupila, aumento dos batimentos cardíacos, broncodilatação e diminuição do peristaltismo.",
        "Contração da pupila, relaxamento da bexiga, aumento da vesícula biliar e bradicardia."
      ],
      correta: 2,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Na resposta Simpática (luta/fuga), o organismo dilata a pupila, acelera os batimentos cardíacos, promove broncodilatação (para captar mais oxigênio), libera glicogênio, reduz salivação e peristaltismo e relaxa a bexiga."
        },
        {
          titulo: "Correção importante do Slide 7",
          destaque: "alerta",
          texto:
            "Atenção turma: no Slide 7 da aula, 'Broncodilatação' e 'Broncoconstrição' apareceram invertidos entre as duas colunas. Para a prova e a prática clínica, o correto é: Simpático = broncodilatação (abre os brônquios para entrar mais ar na luta/fuga) e Parassimpático = broncoconstrição (repouso/relaxamento)."
        }
      ]
    },
    {
      id: "q4",
      blocoId: "bloco-1",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slide 8",
      enunciado:
        "Na farmacologia, diferenciamos claramente farmacodinâmica de farmacocinética. Qual das situações abaixo representa um exemplo de FARMACODINÂMICA?",
      dica:
        "Macete de prova: 'Dinâmica' começa com D de Droga agindo no corpo; 'Cinética' lembra movimento e trajeto do remédio pelo organismo.",
      alternativas: [
        "O comprimido é absorvido no trato gastrointestinal até alcançar a circulação sanguínea.",
        "O fármaco se liga a receptores cerebrais específicos e altera a atividade dos neurônios.",
        "O medicamento é convertido pelo organismo em substâncias mais simples para facilitar sua saída.",
        "Os metabólitos do medicamento são eliminados do organismo através da urina."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Farmacodinâmica é 'o que a droga faz no organismo' — ou seja, como ela se liga aos receptores cerebrais e modifica a atividade neuronal para gerar efeito terapêutico ou adverso."
        },
        {
          titulo: "Por que as outras são Farmacocinética",
          texto:
            "As alternativas A (absorção), C (metabolismo) e D (excreção) descrevem 'o que o organismo faz com a droga' — as etapas da farmacocinética."
        }
      ]
    },
    {
      id: "q5",
      blocoId: "bloco-1",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slides 9 e 23",
      enunciado:
        "Um paciente idoso apresenta comprometimento importante da função hepática (fígado) e da função renal (rins). Ao avaliar a segurança do psicofármaco prescrito, quais duas etapas da farmacocinética estarão mais diretamente afetadas, respectivamente?",
      dica:
        "Relembre as 4 etapas clássicas (ADME): qual etapa converte o medicamento em substâncias mais simples e qual etapa faz a remoção final dos metabólitos?",
      alternativas: [
        "Absorção e Distribuição.",
        "Distribuição e Metabolismo.",
        "Metabolismo e Excreção.",
        "Absorção e Excreção."
      ],
      correta: 2,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "O fígado é o principal responsável pelo Metabolismo (conversão do medicamento em substâncias mais simples), e os rins pela Excreção (remoção dos metabólitos do organismo)."
        },
        {
          titulo: "Conexão prática com o Slide 23",
          texto:
            "Por isso, 'Segurança hepática e renal' aparece entre os primeiros critérios ao escolher um fármaco: quando metabolismo ou excreção estão lentos, a droga pode se acumular e causar intoxicação ou sedação excessiva."
        }
      ]
    },

    // =========================================================================
    // BLOCO 2 — NEUROTRANSMISSORES (5 questões)
    // =========================================================================
    {
      id: "q6",
      blocoId: "bloco-2",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slides 11 e 12",
      enunciado:
        "Sobre a definição e o modo de ação dos neurotransmissores no sistema nervoso, assinale a alternativa correta:",
      dica:
        "Pense onde eles são liberados (sinapse) e nos dois grandes tipos funcionais: os que aumentam e os que diminuem a atividade do neurônio seguinte.",
      alternativas: [
        "São substâncias químicas produzidas pelos neurônios, liberadas na sinapse, que podem atuar como excitadores (aumentando a atividade) ou inibitórios (diminuindo a atividade).",
        "São vitaminas absorvidas exclusivamente da alimentação que circulam apenas dentro das veias periféricas.",
        "Atuam sempre como excitadores, acelerando continuamente todos os neurônios do cérebro.",
        "Controlam apenas reflexos físicos involuntários, sem influência sobre humor, emoções ou tomada de decisões."
      ],
      correta: 0,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Neurotransmissores são mensageiros químicos produzidos pelos neurônios e liberados na sinapse para se ligar a receptores específicos, podendo excitar ou inibir o neurônio receptor."
        },
        {
          titulo: "Relação com funções vitais e comportamento",
          texto:
            "Eles regulam memória, movimento, sono, humor, percepção de dor, emoções, motivação e tomada de decisões — sendo o alvo central da psicofarmacologia."
        }
      ]
    },
    {
      id: "q7",
      blocoId: "bloco-2",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slides 13 e 14",
      enunciado:
        "O equilíbrio do cérebro depende da atuação conjunta de um principal neurotransmissor excitador e um principal neurotransmissor inibitório. Qual alternativa apresenta corretamente esse par e suas funções?",
      dica:
        "Um ajuda em memória, aprendizado e ciclo sono-vigília acelerando o neurônio; o outro reduz a excitabilidade, ajudando no relaxamento e controle da ansiedade.",
      alternativas: [
        "GABA (principal excitador) e Glutamato (principal inibitório).",
        "Glutamato (principal excitador — memória e aprendizado) e GABA (principal inibitório — relaxamento e controle da ansiedade).",
        "Dopamina (principal inibitório do sono) e Serotonina (principal excitador muscular).",
        "Endorfina (principal excitador da dor) e Acetilcolina (principal inibitório da ansiedade)."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "O Glutamato é o principal neurotransmissor excitador (memória, aprendizado, processamento de informações, ciclo sono-vigília e sinalização da dor), enquanto o GABA (ácido gama-aminobutírico) é o principal inibitório (relaxamento, sono e controle da ansiedade)."
        },
        {
          titulo: "Ponte para os psicofármacos",
          texto:
            "Quando o cérebro está em 'alerta máximo' ou agitação intensa, medicamentos como os benzodiazepínicos aumentam justamente a ação do GABA para restaurar o equilíbrio."
        }
      ]
    },
    {
      id: "q8",
      blocoId: "bloco-2",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slides 15 e 16",
      enunciado:
        "Dois neurotransmissores aparecem constantemente nas prescrições de saúde mental: Dopamina e Serotonina. Assinale a alternativa que descreve corretamente o papel de cada um:",
      dica:
        "Um está diretamente ligado a circuitos de recompensa, motivação e controle motor; o outro é famoso como o 'neurotransmissor do bem-estar'.",
      alternativas: [
        "A dopamina regula apenas o apetite e a digestão; a serotonina atua exclusivamente na contração dos músculos esqueléticos.",
        "A dopamina é liberada somente durante o sono profundo; a serotonina é o principal neurotransmissor da resposta de luta ou fuga.",
        "A dopamina atua em circuitos de recompensa, prazer, motivação e controle motor; a serotonina é o neurotransmissor do bem-estar, influenciando humor, apetite, sono e percepção de dor.",
        "Ambas têm exatamente a mesma função exclusiva de reduzir a frequência cardíaca no sistema periférico."
      ],
      correta: 2,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "A Dopamina é fundamental para recompensa, prazer, motivação, aprendizado e controle motor. Já a Serotonina é o neurotransmissor do bem-estar, influenciando humor, apetite, sono e percepção de dor."
        },
        {
          titulo: "Na prática clínica",
          texto:
            "Essa diferença ajuda a entender por que antidepressivos modulam serotonina (entre outros) na depressão/ansiedade, enquanto o excesso de dopamina em áreas específicas se associa a delírios e alucinações tratados com antipsicóticos."
        }
      ]
    },
    {
      id: "q9",
      blocoId: "bloco-2",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slides 17 e 18",
      enunciado:
        "Tanto a Noradrenalina quanto a Acetilcolina atuam no SNC e no SNP, mas desempenham funções bem diferentes. Qual opção associa corretamente cada neurotransmissor à sua atuação principal?",
      dica:
        "Qual deles prepara o corpo para situações de perigo/alerta, e qual deles é essencial para o nervo se comunicar com o músculo?",
      alternativas: [
        "Noradrenalina: atenção, alerta e respostas ao estresse; Acetilcolina: memória, aprendizado e contração muscular.",
        "Noradrenalina: contração muscular voluntária; Acetilcolina: preparo exclusivo para situações de perigo e fuga.",
        "Noradrenalina: alívio natural da dor durante o riso; Acetilcolina: vínculo social e regulação exclusiva do sono.",
        "Noradrenalina: apenas inibição do cérebro; Acetilcolina: apenas controle do apetite e do humor."
      ],
      correta: 0,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "A Noradrenalina prepara o corpo para desafio e perigo (atenção, alerta e respostas ao estresse). A Acetilcolina é essencial para memória, aprendizado e comunicação entre nervos e músculos (contração muscular)."
        },
        {
          titulo: "Na prática clínica",
          texto:
            "Lembrar que ambos agem no SNC e no SNP explica por que medicações que alteram esses mensageiros podem gerar efeitos centrais (alerta, memória) e periféricos (tônus muscular, resposta autonômica)."
        }
      ]
    },
    {
      id: "q10",
      blocoId: "bloco-2",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slides 19 e 20",
      enunciado:
        "Um paciente em acompanhamento relata alívio de dores crônicas e melhora do bem-estar após iniciar caminhadas e atividades em grupo. Qual neurotransmissor atua como 'analgésico natural do corpo' nessa situação, e quais são os outros três neurotransmissores citados na aula ligados a sono, estresse e vínculos sociais?",
      dica:
        "Pense no neurotransmissor liberado em exercícios físicos e riso, e no trio citado no slide 'Outros neurotransmissores importantes'.",
      alternativas: [
        "GABA; os outros três são Glutamato, Dopamina e Acetilcolina.",
        "Acetilcolina; os outros três são Serotonina, GABA e Dopamina.",
        "Endorfinas; os outros três são Histamina, Adrenalina e Oxitocina.",
        "Noradrenalina; os outros três são Glutamato, Endorfina e Serotonina."
      ],
      correta: 2,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "As Endorfinas são liberadas em exercícios físicos, riso e momentos de bem-estar, funcionando como analgésicos naturais (prazer + alívio da dor). Os outros três citados são Histamina (sono), Adrenalina (estresse) e Oxitocina (vínculos sociais)."
        },
        {
          titulo: "Visão integral do cuidado",
          texto:
            "Na prática em saúde, incentivar movimento, convivência e hábitos saudáveis potencializa o tratamento farmacológico ao estimular a própria química cerebral benéfica do paciente."
        }
      ]
    },

    // =========================================================================
    // BLOCO 3 — CLASSES DE PSICOFÁRMACOS (5 questões)
    // =========================================================================
    {
      id: "q11",
      blocoId: "bloco-3",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slides 24 e 25",
      enunciado:
        "Um paciente chega à unidade em ataque de pânico agudo: coração disparado, tremores, agitação intensa e sensação de morte iminente. O médico prescreve um fármaco de início rápido (20 a 40 minutos) que aumenta a ação do GABA. Qual classe e quais exemplos correspondem a essa conduta?",
      dica:
        "Pense na analogia do carro: numa emergência imediata, qual peça você pisa para parar na hora?",
      alternativas: [
        "Antidepressivos ('Carregador de Bateria') — ex.: Fluoxetina, Sertralina e Escitalopram.",
        "Benzodiazepínicos ('Freio de Emergência') — ex.: Clonazepam (Rivotril), Alprazolam (Frontal), Diazepam (Valium) e Bromazepam (Lexotan).",
        "Estabilizadores de Humor ('Amortecedor da Estrada') — ex.: Carbonato de Lítio, Ácido Valproico e Lamotrigina.",
        "Antipsicóticos ('O Filtro') — ex.: Haloperidol (Haldol), Risperidona e Olanzapina."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Os Benzodiazepínicos são o 'Freio de Emergência': aumentam a ação do GABA (que acalma o cérebro) com início rápido (20 a 40 min), indicados em crises agudas de pânico, agitação intensa ou insônia severa."
        },
        {
          titulo: "Cuidados de Enfermagem e Farmácia",
          texto:
            "Exigem controle especial na dispensação e vigilância quanto a sonolência, risco de quedas (especialmente em idosos) e risco de tolerância/dependência se usados por tempo prolongado."
        }
      ]
    },
    {
      id: "q12",
      blocoId: "bloco-3",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slides 24 e 26",
      enunciado:
        "Na farmácia, uma paciente recebe receita de Escitalopram para tratar ansiedade crônica e síndrome do pânico. Ela fica assustada ao ver na caixa que se trata de um 'antidepressivo' e questiona se o médico errou a prescrição. Qual é a orientação correta?",
      dica:
        "Lembre-se do slide sobre o 'Carregador de Bateria': além da depressão, para quais outros quadros essa classe é o tratamento principal de longo prazo?",
      alternativas: [
        "Informar que provavelmente houve erro, pois antidepressivos servem exclusivamente para casos graves de tristeza profunda.",
        "Explicar que o remédio deve ser tomado apenas nos dias em que ela tiver crise de pânico, pois faz efeito em 20 minutos.",
        "Esclarecer que, apesar do nome, os antidepressivos são o tratamento de longo prazo para ansiedade, TOC e pânico, reorganizando serotonina, noradrenalina e dopamina ao longo de 2 a 4 semanas.",
        "Orientar que ela suspenda o medicamento se não sentir melhora completa nos primeiros 3 dias de uso."
      ],
      correta: 2,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Antidepressivos ('Carregador de Bateria') não servem só para depressão: são o tratamento de longo prazo para ansiedade crônica, TOC e síndrome do pânico, com início lento de 2 a 4 semanas."
        },
        {
          titulo: "Exemplos cobrados na aula e adesão",
          texto:
            "Exemplos: Fluoxetina, Sertralina, Escitalopram, Venlafaxina e Amitriptilina. Acolher essa dúvida no balcão ou na triagem evita o abandono precoce do tratamento."
        }
      ]
    },
    {
      id: "q13",
      blocoId: "bloco-3",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slides 24 e 27",
      enunciado:
        "Qual alternativa explica corretamente o papel dos Estabilizadores de Humor ('Amortecedor da Estrada') e apresenta exemplos corretos dessa classe?",
      dica:
        "Enquanto o antidepressivo puxa o humor de baixo para o meio, o amortecedor impede que o humor vá para os dois extremos...",
      alternativas: [
        "Impedem que o humor vá tanto para o fundo do poço (depressão) quanto para o topo descontrolado (mania/euforia do Transtorno Bipolar) ou explosões de impulsividade — ex.: Carbonato de Lítio, Ácido Valproico, Lamotrigina e Carbamazepina.",
        "Servem apenas para sedação imediata em pronto-socorro em 20 minutos — ex.: Diazepam, Clonazepam e Bromazepam.",
        "Bloqueiam exclusivamente delírios persecutórios em poucas horas — ex.: Haloperidol, Quetiapina e Clozapina.",
        "Puxam o humor apenas de baixo para cima em pacientes sem histórico de oscilação — ex.: Fluoxetina e Amitriptilina."
      ],
      correta: 0,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Os Estabilizadores de Humor ('Amortecedor da Estrada') protegem contra os dois extremos — depressão e mania/euforia — com tempo médio de resposta de 1 a 3 semanas. Exemplos: Carbonato de Lítio (Carbolitium), Ácido Valproico (Depakote/Depakene), Lamotrigina e Carbamazepina."
        },
        {
          titulo: "Sinais de alerta para a equipe",
          texto:
            "Fique atento a sinais de virada maníaca: dormir 2 horas com energia total, fala acelerada, ideias grandiosas, compras impulsivas, irritabilidade ou exposição a riscos."
        }
      ]
    },
    {
      id: "q14",
      blocoId: "bloco-3",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slides 24 e 28",
      enunciado:
        "Um paciente relata ouvir vozes que ninguém mais ouve comentando seus atos (alucinações) e afirma com certeza absoluta que os vizinhos querem envenenar sua comida (delírio), além de apresentar agitação psicomotora. Qual mecanismo principal, qual classe e quais exemplos correspondem ao tratamento desse quadro?",
      dica:
        "Lembre-se da analogia d'O Filtro': qual neurotransmissor está em excesso fazendo o cérebro dar importância máxima a estímulos irrelevantes?",
      alternativas: [
        "Falta de acetilcolina — tratado com Benzodiazepínicos (Frontal, Rivotril).",
        "Excesso de atividade de dopamina em áreas específicas — tratado com Antipsicóticos ('O Filtro'), como Haloperidol (Haldol), Risperidona, Quetiapina, Olanzapina e Clozapina.",
        "Excesso de GABA — tratado com Estabilizadores de Humor (Lamotrigina, Carbamazepina).",
        "Deficiência de endorfina — tratado exclusivamente com Antidepressivos (Fluoxetina, Sertralina)."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "O excesso de atividade de dopamina em áreas específicas leva o cérebro a dar importância máxima a estímulos irrelevantes, gerando delírios e alucinações. Os Antipsicóticos ('O Filtro') modulam esse quadro."
        },
        {
          titulo: "Atenção aos dois tempos de ação (Slide 28)",
          texto:
            "Na prática clínica, a agitação costuma responder em horas/dias, mas os delírios e alucinações levam semanas para ceder. Observe também sintomas negativos, como isolamento social, rosto sem expressão e fala monótona."
        }
      ]
    },
    {
      id: "q15",
      blocoId: "bloco-3",
      tipo: "objetiva",
      etiqueta: "Integradora",
      slideRef: "Slides 23 a 28",
      enunciado:
        "Comparando o tempo esperado para início de efeito clínico das classes estudadas, qual sequência está corretamente ordenada do efeito MAIS RÁPIDO para o MAIS LENTO?",
      dica:
        "Compare a ampulheta de cada slide: 20–40 min → horas/dias → 1–3 semanas → 2–4 semanas.",
      alternativas: [
        "Antidepressivos (20–40 min) → Estabilizadores (horas/dias) → Benzodiazepínicos (1–3 semanas) → Antipsicóticos (2–4 semanas).",
        "Estabilizadores de Humor (20–40 min) → Benzodiazepínicos (1–3 semanas) → Antipsicóticos (2–4 semanas) → Antidepressivos (meses).",
        "Todas as quatro classes de psicofármacos atingem efeito clínico completo em até 40 minutos após o primeiro comprimido.",
        "Benzodiazepínicos (20–40 min) → Antipsicóticos na agitação (horas/dias) → Estabilizadores de Humor (1–3 semanas) → Antidepressivos (2–4 semanas)."
      ],
      correta: 3,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Freio de Emergência / Benzodiazepínicos (20 a 40 min) → O Filtro / Antipsicóticos na agitação (horas/dias; delírios levam semanas) → Amortecedor / Estabilizadores (1 a 3 semanas) → Carregador / Antidepressivos (2 a 4 semanas)."
        },
        {
          titulo: "Critérios de escolha (Slide 23)",
          texto:
            "Além do tempo de ação, a escolha do fármaco considera estilo de vida, segurança hepática/renal, curso da doença, comorbidades (ex.: depressão + ansiedade), gravidade, mecanismo, tolerância e eficácia."
        }
      ]
    },

    // =========================================================================
    // BLOCO 4 — DINÂMICA RÁPIDA: CASOS ABERTOS DO SLIDE (3 casos)
    // =========================================================================
    {
      id: "q16",
      blocoId: "bloco-4",
      tipo: "aberta",
      etiqueta: "Dinâmica Rápida • Caso 1",
      slideRef: "Slide 30",
      enunciado:
        "Um paciente começou a tomar um remédio há 3 dias para tristeza profunda e diz que vai jogar fora porque ainda não sentiu alegria. Que classe ele está tomando e o que você explica para ele?",
      dica:
        "Pense na analogia do carro: qual classe funciona como um 'Carregador de Bateria' e quanto tempo demora para mostrar efeito?",
      passosExplicacao: [
        {
          titulo: "1. Classe envolvida",
          texto:
            "Antidepressivos — o 'Carregador de Bateria' (ex.: Fluoxetina, Sertralina, Escitalopram, Venlafaxina, Amitriptilina)."
        },
        {
          titulo: "2. Por que ainda não houve melhora",
          texto:
            "O efeito é lento (2 a 4 semanas). O antidepressivo não gera euforia imediata: ele reorganiza gradualmente a disponibilidade de serotonina, noradrenalina e dopamina ao longo das semanas."
        },
        {
          titulo: "3. O que explicar ao paciente na prática",
          texto:
            "Acolher o desânimo, explicar que 3 dias ainda é cedo demais para avaliar o resultado, orientar NÃO jogar fora nem interromper por conta própria, manter o uso diário regular e comunicar o médico caso surjam efeitos colaterais incômodos."
        }
      ]
    },
    {
      id: "q17",
      blocoId: "bloco-4",
      tipo: "aberta",
      etiqueta: "Dinâmica Rápida • Caso 2",
      slideRef: "Slide 31",
      enunciado:
        "Uma aluna toma um remédio toda noite há 2 anos para dormir, mas agora precisa de 3 comprimidos para fazer o mesmo efeito de antes e fica esquecida durante o dia. Que classe é essa?",
      dica:
        "Qual classe age no GABA com efeito rápido para dormir/acalmar, mas gera tolerância e prejuízo de memória quando usada continuamente por anos?",
      passosExplicacao: [
        {
          titulo: "1. Classe envolvida",
          texto:
            "Benzodiazepínicos — o 'Freio de Emergência' (ex.: Clonazepam/Rivotril, Alprazolam/Frontal, Diazepam/Valium, Bromazepam/Lexotan)."
        },
        {
          titulo: "2. O que está acontecendo clinicamente",
          texto:
            "O aumento de 1 para 3 comprimidos caracteriza TOLERÂNCIA (o organismo exige doses maiores para o mesmo efeito no GABA), acompanhada de risco de dependência e prejuízo cognitivo/esquecimento durante o dia."
        },
        {
          titulo: "3. Conduta e orientação prática",
          texto:
            "Benzodiazepínicos são para crises agudas/curto prazo, não uso contínuo por anos sem reavaliação. Alerta essencial: nunca orientar suspensão brusca por conta própria — encaminhar ao médico para plano de desmame seguro e tratamento da causa da insônia."
        }
      ]
    },
    {
      id: "q18",
      blocoId: "bloco-4",
      tipo: "aberta",
      etiqueta: "Dinâmica Rápida • Caso 3",
      slideRef: "Slide 32",
      enunciado:
        "Uma mulher conta que há uma semana dorme apenas 3 horas, sente-se ótima, comprou 15 pares de sapato no cartão de crédito e fala sem parar. Qual classe de medicamento falta ajustar no tratamento dela?",
      dica:
        "O humor subiu demais para o 'topo descontrolado' (mania/euforia). Qual peça do carro impede esse balanço extremo?",
      passosExplicacao: [
        {
          titulo: "1. Classe que falta ajustar",
          texto:
            "Estabilizadores de Humor — o 'Amortecedor da Estrada' (ex.: Carbonato de Lítio/Carbolitium, Ácido Valproico/Depakote, Lamotrigina, Carbamazepina)."
        },
        {
          titulo: "2. Reconhecimento do quadro clínico",
          texto:
            "Quadro clássico de mania/euforia do Transtorno Bipolar: redução acentuada do sono sem cansaço ('sente-se ótima'), fala acelerada sem parar e gastos impulsivos que colocam a paciente em risco."
        },
        {
          titulo: "3. Orientação prática à equipe e família",
          texto:
            "Tempo médio de ação dos estabilizadores é de 1 a 3 semanas. É prioridade encaminhar para reavaliação médica para ajuste terapêutico, orientar a família sobre riscos de impulsividade e reforçar a adesão contínua após estabilizar."
        }
      ]
    }
  ]
});
