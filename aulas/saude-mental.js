window.AULAS.push({
  id: "saude-mental",
  titulo: "Saúde Mental",
  disciplina: "Psicologia Aplicada & Humanização em Saúde",
  descricao:
    "Revisão completa sobre o conceito de Saúde Mental (OMS), modelo Biopsicossocial, sinais de atenção, Comunicação em Saúde e Inteligência Emocional com seus 5 pilares.",
  materialOrigem: "SAÚDE MENTAL.pdf (37 slides)",
  blocos: [
    {
      id: "sm-bloco-1",
      titulo: "Saúde Mental & Biopsicossocial",
      sigla: "Bloco 1",
      descricao: "Definição da OMS, mitos, modelo Biopsicossocial e sinais de atenção / Burnout"
    },
    {
      id: "sm-bloco-2",
      titulo: "Comunicação em Saúde",
      sigla: "Bloco 2",
      descricao: "Mehrabian (93% não verbal), elementos da comunicação, verbal vs. não verbal e soft skill"
    },
    {
      id: "sm-bloco-3",
      titulo: "Inteligência Emocional",
      sigla: "Bloco 3",
      descricao: "QI vs. IE, Emoção vs. Sentimento, Daniel Goleman e os 5 pilares (intrapessoal e interpessoal)"
    },
    {
      id: "sm-bloco-4",
      titulo: "Dinâmica Rápida",
      sigla: "Bloco 4",
      descricao: "Casos práticos do cotidiano em saúde para debate aberto passo a passo"
    }
  ],
  questoes: [
    // =========================================================================
    // BLOCO 1 — SAÚDE MENTAL, BIOPSICOSSOCIAL & SINAIS DE ATENÇÃO (5 questões)
    // =========================================================================
    {
      id: "sm-q1",
      blocoId: "sm-bloco-1",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slide 2",
      enunciado:
        "De acordo com a definição da Organização Mundial da Saúde (OMS) apresentada na aula, como a Saúde Mental deve ser compreendida?",
      dica:
        "Lembre-se dos cinco verbos/ações ligados ao bem-estar na definição da OMS: lidar com estresses, habilidades, aprender, trabalhar e...",
      alternativas: [
        "Como um estado de bem-estar que permite ao indivíduo lidar com os estresses da rotina, desenvolver suas habilidades, aprender, trabalhar e contribuir para a comunidade.",
        "Como a completa ausência de qualquer sentimento de tristeza, medo ou cansaço ao longo da vida.",
        "Como a capacidade de manter a produtividade máxima mesmo ignorando limites físicos e emocionais.",
        "Como a inexistência de qualquer diagnóstico psiquiátrico registrado em prontuário médico."
      ],
      correta: 0,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "A OMS define saúde mental como um estado de bem-estar que permite lidar com os estresses normais da rotina, desenvolver habilidades, aprender, trabalhar e contribuir para a comunidade."
        },
        {
          titulo: "Na prática em saúde",
          texto:
            "Essa visão amplia o cuidado: cuidar da saúde mental não é apenas tratar transtornos graves, mas também apoiar a funcionalidade, os vínculos e o bem-estar no dia a dia."
        }
      ]
    },
    {
      id: "sm-q2",
      blocoId: "sm-bloco-1",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slides 3 a 9",
      enunciado:
        "Durante uma conversa na recepção da unidade, um acompanhante comenta que ansiedade e esgotamento são 'frescura' ou 'falta de vontade'. Com base na aula, qual afirmação corrige corretamente essa visão?",
      dica:
        "Relembre as duas colunas do slide da capivara: o que Saúde Mental NÃO É versus o que ela É.",
      alternativas: [
        "Saúde mental significa nunca passar por sofrimento emocional; quem sofre tem fraqueza de caráter.",
        "Saúde mental é apenas a ausência de transtorno mental diagnosticado por um psiquiatra.",
        "Saúde mental não é frescura, falta de vontade, fraqueza, ausência de sofrimento nem ausência de transtorno — ela é mais do que a simples ausência de doenças.",
        "Saúde mental depende exclusivamente de força de vontade individual, sem relação com o ambiente ou o corpo."
      ],
      correta: 2,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "A aula destaca claramente que saúde mental NÃO é frescura, falta de vontade, fraqueza, ausência de sofrimento nem ausência de transtorno — ela É mais do que a ausência de doenças."
        },
        {
          titulo: "Combate ao estigma na saúde",
          texto:
            "Desconstruir esses rótulos acolhe o paciente e evita que ele adie a busca por ajuda por vergonha ou medo de julgamento da equipe."
        }
      ]
    },
    {
      id: "sm-q3",
      blocoId: "sm-bloco-1",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slide 10",
      enunciado:
        "Dois irmãos gêmeos univitelinos (mesma carga genética) cresceram com vivências afetivas, pressões sociais e interpretações emocionais diferentes; na vida adulta, apenas um desenvolveu um quadro de adoecimento mental. Qual abordagem explica corretamente essa diferença?",
      dica:
        "Pense no diagrama dos três círculos entrelaçados: corpo/genética + mente/emoções + ambiente/cultura/relacionamentos.",
      alternativas: [
        "Modelo exclusivamente biológico, pois apenas o DNA determina quem adoece emocionalmente.",
        "Abordagem Biopsicossocial, que entende saúde e doença como resultado da interação entre fatores biológicos, psicológicos e sociais.",
        "Modelo puramente social, que desconsidera completamente genética, corpo e ambiente intrauterino.",
        "Abordagem biomédica tradicional, focada apenas em exames laboratoriais e prescrição de remédios."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "A abordagem Biopsicossocial entende saúde e doença como interação entre fatores biológicos (corpo, genética), psicológicos (mente, emoções, pensamentos) e sociais (ambiente, cultura, relacionamentos)."
        },
        {
          titulo: "Subjetividade e gêmeos univitelinos",
          texto:
            "Mesmo compartilhando o mesmo DNA — e até o ambiente intrauterino — cada pessoa constrói sua própria subjetividade a partir das experiências, relações e contexto em que vive."
        }
      ]
    },
    {
      id: "sm-q4",
      blocoId: "sm-bloco-1",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slide 11",
      enunciado:
        "Uma técnica de saúde acumula meses de sono ruim, cansaço constante e irritabilidade, mas ignora esses alertas porque 'todo mundo no setor está igual'. Segundo o slide 'Sinais de Atenção', qual é o principal risco dessa postura?",
      dica:
        "Lembre-se do semáforo do Slide 11: o que acontece quando a rotina camufla o estrago porque todos ao redor parecem estar fazendo o mesmo?",
      alternativas: [
        "O cansaço comum se resolve sozinho quando todo o grupo mantém o mesmo ritmo intenso.",
        "Ignorar sinais diários transforma o cansaço comum em exaustão crônica, ansiedade paralisante ou Burnout, pois a rotina camufla o estrago e normaliza o adoecimento coletivo.",
        "O esgotamento emocional só evolui para Burnout quando a pessoa trabalha isolada, fora de equipes.",
        "Reconhecer sinais precoces de cansaço aumenta artificialmente a ansiedade e deve ser evitado."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Ignorar os sinais diários transforma o cansaço comum em exaustão crônica, ansiedade paralisante ou Burnout. Como todos ao redor parecem fazer o mesmo, a rotina camufla o problema e normaliza o adoecimento coletivo."
        },
        {
          titulo: "Atenção na área da saúde",
          texto:
            "Profissionais de enfermagem e farmácia convivem com plantões puxados e alta cobrança — perceber o 'sinal amarelo' antes do 'vermelho' protege a própria saúde e a segurança dos pacientes."
        }
      ]
    },
    {
      id: "sm-q5",
      blocoId: "sm-bloco-1",
      tipo: "objetiva",
      etiqueta: "Integradora",
      slideRef: "Slides 2, 9 e 10",
      enunciado:
        "Um paciente realiza exames de rotina com resultados físicos normais e não possui nenhum transtorno psiquiátrico diagnosticado, mas relata angústia intensa, isolamento social e dificuldade para trabalhar. À luz da aula, qual análise está correta?",
      dica:
        "Reúna a definição da OMS, o conceito de que saúde mental vai além da ausência de transtorno e o olhar biopsicossocial.",
      alternativas: [
        "Ele está plenamente saudável mentalmente, pois não tem diagnóstico de transtorno nem alteração nos exames físicos.",
        "A equipe deve focar apenas em repetir exames biológicos, já que fatores sociais não afetam a saúde.",
        "Mesmo sem diagnóstico de transtorno, sua saúde mental está comprometida — pois ela é mais que ausência de doença e envolve bem-estar biopsicossocial e capacidade de lidar com a rotina.",
        "Como o sofrimento faz parte da vida, não cabe nenhum tipo de escuta ou encaminhamento nesse caso."
      ],
      correta: 2,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Saúde mental não se resume à ausência de transtorno ou doença. Quando o sofrimento impede a pessoa de lidar com a rotina, trabalhar ou manter vínculos, há prejuízo real que merece acolhimento e cuidado biopsicossocial."
        },
        {
          titulo: "Olhar técnico humanizado",
          texto:
            "Na porta de entrada do serviço (triagem, recepção, farmácia ou enfermaria), validar o sofrimento mesmo sem laudo prévio faz toda a diferença na prevenção de quadros mais graves."
        }
      ]
    },

    // =========================================================================
    // BLOCO 2 — A IMPORTÂNCIA DA COMUNICAÇÃO EM SAÚDE (5 questões)
    // =========================================================================
    {
      id: "sm-q6",
      blocoId: "sm-bloco-2",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slide 13",
      enunciado:
        "A palavra comunicação vem do latim communicare ('tornar comum') e cumpre o papel de 'mediar subjetividades'. Segundo a aula, quais fatores melhoram esse processo entre emissor e receptor?",
      dica:
        "Relembre os três pilares citados na definição do Slide 13 para tornar a comunicação mais eficaz no âmbito pessoal e profissional.",
      alternativas: [
        "Falar o mais rápido possível, usar jargões técnicos difíceis e manter distância emocional.",
        "Clareza, assertividade e congruência entre corpo e voz.",
        "Repetir ordens em voz alta sem verificar a interpretação do receptor.",
        "Substituir completamente o diálogo presencial por mensagens escritas padronizadas."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Comunicar é trocar informações, ideias e sentimentos entre um emissor e um receptor que interpreta a mensagem — e isso melhora com clareza, assertividade e congruência entre corpo e voz."
        },
        {
          titulo: "O que significa 'mediar subjetividades'",
          texto:
            "Cada paciente enxerga a doença a partir de sua história, medos e valores. 'Tornar comum' significa construir entendimento real, não apenas despejar informações técnicas."
        }
      ]
    },
    {
      id: "sm-q7",
      blocoId: "sm-bloco-2",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slides 14 a 18",
      enunciado:
        "Nos slides de 'Comunicar ≠ Falar', vimos o exemplo de alguém gritando com expressão furiosa enquanto diz 'Estou calmo!'. De acordo com os estudos de Albert Mehrabian apresentados na aula, como se divide o impacto emocional da comunicação?",
      dica:
        "Lembre-se do total de 93% não verbal: qual porcentagem cabe às palavras, qual cabe ao tom de voz e qual cabe à expressão facial?",
      alternativas: [
        "55% palavras (verbal), 38% expressão facial e 7% tom de voz.",
        "70% palavras (verbal), 20% tom de voz e 10% expressão facial.",
        "7% componente verbal (palavras), 38% componente vocal (tom de voz) e 55% componente facial (expressão facial) — somando 93% não verbal.",
        "33% palavras, 33% tom de voz e 34% postura corporal."
      ],
      correta: 2,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Pelo modelo de Albert Mehrabian: 7% vêm do componente verbal (palavras), 38% do vocal (tom de voz) e 55% da expressão facial — ou seja, 93% são não verbais."
        },
        {
          titulo: "Aplicação direta no atendimento",
          texto:
            "Quando o que falamos contradiz nosso rosto ou tom de voz (incongruência), o paciente acredita no não verbal. Dizer 'pode perguntar' revirando os olhos ou em tom seco afasta o paciente e quebra a confiança."
        }
      ]
    },
    {
      id: "sm-q8",
      blocoId: "sm-bloco-2",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slide 19",
      enunciado:
        "No pronto-socorro barulhento, um profissional cansado explica um exame usando vários termos técnicos para uma paciente com dor intensa e baixa escolaridade. Identifique corretamente os quatro elementos da comunicação nessa cena:",
      dica:
        "Pense em quem envia a informação (emissor), o que está sendo enviado (mensagem), quem recebe e interpreta (receptor) e o que atrapalha o entendimento (ruído).",
      alternativas: [
        "Emissor: profissional de saúde; Mensagem: conteúdo técnico ou emocional transmitido; Receptor: paciente/família (influenciado por medo, dor e escolaridade); Ruído: barulho do hospital, termos técnicos e estado emocional.",
        "Emissor: barulho do hospital; Mensagem: paciente/família; Receptor: conteúdo técnico; Ruído: profissional de saúde.",
        "Emissor: paciente; Mensagem: barulho do setor; Receptor: prontuário; Ruído: apenas defeito no microfone.",
        "Emissor: termos técnicos; Mensagem: cansaço; Receptor: hospital; Ruído: escolaridade apenas."
      ],
      correta: 0,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Emissor = profissional de saúde (crenças, cansaço e tom de voz influenciam); Mensagem = conteúdo técnico ou emocional; Receptor = paciente/família (influenciado por medo, dor e escolaridade); Ruído = barulho do hospital, uso de termos técnicos ou estado emocional das partes."
        },
        {
          titulo: "Correção importante do Slide 19",
          destaque: "alerta",
          texto:
            "Atenção turma: no Slide 19 da aula, os títulos 'Receptor' e 'Mensagem' apareceram invertidos nas caixas de texto. Para a prova e a prática clínica, o correto é: Mensagem = o conteúdo técnico ou emocional; Receptor = o paciente/família que recebe e interpreta essa mensagem."
        }
      ]
    },
    {
      id: "sm-q9",
      blocoId: "sm-bloco-2",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slide 20",
      enunciado:
        "Comparando a comunicação VERBAL e a NÃO VERBAL conforme o quadro apresentado na aula, assinale a alternativa correta:",
      dica:
        "Compare presença do interlocutor, canais e vantagens de cada coluna no quadro do Slide 20.",
      alternativas: [
        "Na comunicação verbal o interlocutor precisa obrigatoriamente estar presente; já na não verbal ele pode estar ausente.",
        "A comunicação verbal usa palavras/signos linguísticos (oral e escrito), permite correção e tende a ser rápida e racional; a não verbal usa gestos, linguagem corporal e elementos paralinguísticos, exige presença do interlocutor e transmite emoções e sentimentos.",
        "A comunicação não verbal serve apenas para transmitir cálculos e receitas escritas, sem relação com sentimentos.",
        "A comunicação verbal não permite correções posteriores, enquanto a não verbal é sempre totalmente consciente."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "A comunicação verbal (oral/escrita) pode ocorrer com ou sem o interlocutor presente, é rápida, clara, consciente/racional e permite correção. A não verbal (gestos, postura, paralinguística) exige o interlocutor presente ('indispensável') e transmite emoções e sentimentos."
        },
        {
          titulo: "Na prática clínica",
          texto:
            "Entregar uma receita escrita (verbal) não basta se, na entrega presencial, o não verbal transmitir pressa ou frieza — os dois canais precisam trabalhar juntos."
        }
      ]
    },
    {
      id: "sm-q10",
      blocoId: "sm-bloco-2",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slides 21 e 22",
      enunciado:
        "Na aula vimos que 'a comunicação é o oxigênio' na saúde e que ela é classificada principalmente como uma competência comportamental (soft skill) de desenvolvimento contínuo. Quais três impactos práticos diretos da boa comunicação nos serviços de saúde foram destacados no Slide 22?",
      dica:
        "Pense nos três retângulos verdes no final do Slide 22: o paciente segue melhor o tratamento, fica mais protegido de erros e a instituição evita conflitos legais.",
      alternativas: [
        "Aumento da venda de exames, redução do tempo de consulta para 2 minutos e eliminação da escuta ativa.",
        "Adesão ao tratamento, segurança do paciente e redução de processos judiciais.",
        "Substituição das competências técnicas pela simpatia, dispensa de prontuário e trabalho isolado.",
        "Apenas satisfação estética da recepção, sem impacto clínico ou jurídico."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Uma comunicação acolhedora, com escuta ativa e equilíbrio entre objetividade e subjetividade gera três resultados diretos: maior ADESÃO ao tratamento, maior SEGURANÇA DO PACIENTE e REDUÇÃO DE PROCESSOS JUDICIAIS."
        },
        {
          titulo: "Frase-chave do Slide 21",
          texto:
            "'O paciente pode esquecer sua orientação, mas nunca esquecerá como você o fez sentir durante a conversa.' Boa comunicação é habilidade comportamental (soft skill) essencial ao lado da técnica."
        }
      ]
    },

    // =========================================================================
    // BLOCO 3 — INTELIGÊNCIA EMOCIONAL E SEUS 5 PILARES (5 questões)
    // =========================================================================
    {
      id: "sm-q11",
      blocoId: "sm-bloco-3",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slides 25 e 26",
      enunciado:
        "Sobre a relação entre o QI (Coeficiente de Inteligência tradicional), a teoria das Inteligências Múltiplas de Howard Gardner e o sucesso profissional apresentada nos slides, assinale a alternativa correta:",
      dica:
        "Relembre a proporção 20% vs. 80% do Slide 26 e como Howard Gardner expandiu a visão além do lógico-matemático e linguístico.",
      alternativas: [
        "O QI tradicional responde por 100% do sucesso profissional, tornando irrelevantes a inteligência emocional e o contexto social.",
        "Howard Gardner reduziu a inteligência humana apenas ao raciocínio matemático e à velocidade de cálculo.",
        "O QI tradicional foca em raciocínio lógico-matemático e linguístico e explica cerca de 20% do sucesso profissional; os outros 80% envolvem fatores como Inteligência Emocional, acaso e classe social, enquanto Gardner expandiu o conceito para inteligências múltiplas (como interpessoal e intrapessoal).",
        "A inteligência interpessoal e a intrapessoal são medidas exclusivamente por provas de matemática escolar."
      ],
      correta: 2,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "O QI tradicional (lógico-matemático e linguístico) corresponde a cerca de 20% do sucesso profissional. Os outros 80% passam por fatores como Inteligência Emocional (IE), acaso e classe social. Howard Gardner expandiu a inteligência para múltiplas áreas (musical, espacial, corporal-cinestésica, interpessoal, intrapessoal e naturalista)."
        },
        {
          titulo: "Na prática da área da saúde",
          texto:
            "Dominar a técnica (saber puncionar, dispensar ou calcular doses) é indispensável, mas quem cresce e sustenta uma carreira saudável desenvolve também inteligência intrapessoal e interpessoal."
        }
      ]
    },
    {
      id: "sm-q12",
      blocoId: "sm-bloco-3",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slides 27 e 28",
      enunciado:
        "Ao receber uma notícia inesperada no plantão, um profissional sente imediatamente batimentos cardíacos acelerados e tremor nas mãos (susto/raiva). Horas depois, ao refletir sobre o ocorrido, passa a nutrir mágoa ou ciúmes. Qual alternativa diferencia corretamente EMOÇÃO de SENTIMENTO segundo a aula?",
      dica:
        "Lembre-se do quadro comparativo do Slide 28: um é no CORPO (reação breve ao estímulo) e o outro é na MENTE (interpretação duradoura).",
      alternativas: [
        "Emoção é uma reação complexa, breve e corporal a um estímulo (ex.: alegria, tristeza, nojo, raiva); Sentimento é a interpretação mental duradoura resultante de uma experiência emocional (ex.: amor, felicidade, ódio, ciúmes).",
        "Sentimento é a reação física imediata e passageira (como tremor e taquicardia); Emoção é sempre permanente e puramente racional.",
        "Emoção e sentimento são sinônimos exatos, sem qualquer diferença fisiológica ou temporal.",
        "Emoção ocorre apenas na mente consciente, sem envolvimento do sistema nervoso ou musculoesquelético."
      ],
      correta: 0,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Emoção = reação corporal/fisiológica breve a um estímulo (interação sistema nervoso + musculoesquelético; ex.: alegria, tristeza, nojo, raiva). Sentimento = resultado mental mais duradouro de uma experiência emocional (ex.: amor, felicidade, ódio, ciúmes)."
        },
        {
          titulo: "Por que essa diferença ajuda no trabalho",
          texto:
            "Não controlamos o disparo automático da emoção no corpo (como o susto ou a raiva inicial), mas podemos reconhecer essa reação antes que vire uma resposta impulsiva ou um sentimento destrutivo duradouro."
        }
      ]
    },
    {
      id: "sm-q13",
      blocoId: "sm-bloco-3",
      tipo: "objetiva",
      etiqueta: "Conceitual",
      slideRef: "Slide 29",
      enunciado:
        "Segundo Daniel Goleman (1998), citado na aula, o que define a Inteligência Emocional (IE) e quais benefícios ela traz?",
      dica:
        "Pense nos quatro blocos em destaque no Slide 29: desempenho, relacionamentos, autoconhecimento e felicidade.",
      alternativas: [
        "É a capacidade de reprimir e nunca demonstrar qualquer emoção no ambiente de trabalho, garantindo frieza absoluta.",
        "É a capacidade de identificar nossos próprios sentimentos e os dos outros, nos motivarmos e gerir bem as emoções em nós e nos relacionamentos — melhorando desempenho, fortalecendo relacionamentos, promovendo autoconhecimento e aumentando a felicidade.",
        "É a habilidade de memorizar protocolos médicos mais rápido do que os colegas.",
        "É um traço genético fixo que não pode ser treinado nem desenvolvido na vida adulta."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Para Daniel Goleman (1998), IE é identificar nossos próprios sentimentos e os dos outros, motivar-se e gerir bem as emoções em si e nos relacionamentos — o que melhora o desempenho, fortalece relacionamentos, promove autoconhecimento e aumenta a felicidade."
        },
        {
          titulo: "Desmistificando um erro comum",
          texto:
            "Ter inteligência emocional NÃO é 'engolir' ou fingir que não sente nada, e sim reconhecer e conduzir as emoções de forma consciente e saudável."
        }
      ]
    },
    {
      id: "sm-q14",
      blocoId: "sm-bloco-3",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slides 30 a 36",
      enunciado:
        "Os 5 pilares da Inteligência Emocional dividem-se em duas dimensões. Quais três pilares pertencem à DIMENSÃO INTRAPESSOAL ('comigo mesmo') e qual exemplo corresponde corretamente a eles?",
      dica:
        "Olhe mentalmente para a coluna verde (esquerda) do Slide 36: todos os três começam com o prefixo 'Auto...'!",
      alternativas: [
        "Empatia, Simpatia e Relacionamento Interpessoal — focados apenas em agradar colegas.",
        "Autoconhecimento emocional (dar nome às emoções na hora em que ocorrem), Autorregulação (manejar emoções difíceis com pausa estratégica e reavaliação cognitiva) e Automotivação (usar emoções a serviço de um objetivo, com resiliência e antifragilidade).",
        "Autoconhecimento, Empatia e Gestão de Conflitos — todos voltados exclusivamente ao outro.",
        "Apenas Autorregulação e Simpatia, pois o autoconhecimento pertence à dimensão interpessoal."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Dimensão Intrapessoal (comigo mesmo) reúne os 3 'Autos': Autoconhecimento emocional (nomear a emoção na hora), Autorregulação (pausa estratégica, reavaliação cognitiva) e Automotivação (resiliência e antifragilidade a serviço de um objetivo)."
        },
        {
          titulo: "Macete rápido para a prova",
          texto:
            "INTRA = dentro de mim → 3 pilares com 'AUTO' (Autoconhecimento, Autorregulação, Automotivação). INTER = entre pessoas → Empatia e Relacionamento Interpessoal."
        }
      ]
    },
    {
      id: "sm-q15",
      blocoId: "sm-bloco-3",
      tipo: "objetiva",
      etiqueta: "Caso Clínico",
      slideRef: "Slides 32, 34 e 36",
      enunciado:
        "Uma paciente chora ao receber um diagnóstico difícil. Na dimensão INTERPESSOAL ('com o outro') da Inteligência Emocional, qual é a diferença fundamental entre EMPATIA e SIMPATIA apresentada na aula?",
      dica:
        "Relembre as duas frases curtas do Slide 36: 'Eu sinto COM você' versus 'Eu sinto POR você'.",
      alternativas: [
        "Simpatia é escuta ativa profunda e conexão; Empatia é apenas educadamente sentir pena à distância.",
        "Empatia é 'Eu sinto com você' (imersão, conexão, escuta ativa e validação do sentimento alheio), enquanto Simpatia é 'Eu sinto por você' (preocupação mantendo distância).",
        "Empatia significa concordar com qualquer pedido do paciente mesmo que coloque sua segurança em risco.",
        "Simpatia e Empatia têm exatamente o mesmo significado no acolhimento em saúde."
      ],
      correta: 1,
      passosExplicacao: [
        {
          titulo: "Por que esta é a correta",
          texto:
            "Empatia = 'Eu sinto com você' (imersão, conexão, escuta ativa e validação do sentimento alheio). Simpatia = 'Eu sinto por você' (preocupação, porém com distância). Junto com Relacionamento Interpessoal (gestão de conflitos, influência, colaboração e comunicação assertiva), formam a dimensão interpessoal."
        },
        {
          titulo: "Na prática da equipe de saúde",
          texto:
            "Validar ('imagino o quanto essa notícia está sendo pesada para você, estou aqui para tirar suas dúvidas') cria conexão real — diferente de frases distantes ou minimizadoras como 'calma, tem gente pior'."
        }
      ]
    },

    // =========================================================================
    // BLOCO 4 — DINÂMICA RÁPIDA: CASOS PRÁTICOS PARA DEBATE ABERTO (3 casos)
    // =========================================================================
    {
      id: "sm-q16",
      blocoId: "sm-bloco-4",
      tipo: "aberta",
      etiqueta: "Dinâmica Rápida • Caso 1",
      slideRef: "Slides 15 a 22",
      enunciado:
        "Em um plantão lotado e barulhento, um profissional exausto orienta a família de um paciente usando vários termos técnicos difíceis, com o rosto tenso e voz apressada, enquanto diz: 'Podem ficar tranquilos, é bem simples'. A família sai angustiada e faz o preparo errado. O que falhou nessa comunicação e como corrigir?",
      dica:
        "Analise a cena usando três ferramentas da aula: a regra de Mehrabian (93% não verbal), os ruídos da comunicação e o acolhimento.",
      passosExplicacao: [
        {
          titulo: "1. Incongruência (Albert Mehrabian — 93% não verbal)",
          texto:
            "As palavras diziam 'fiquem tranquilos' (apenas 7%), mas o tom de voz apressado (38%) e a expressão facial tensa (55%) comunicaram pressa e insegurança — gerando desconfiança na família."
        },
        {
          titulo: "2. Ruídos da comunicação presentes na cena",
          texto:
            "Houve múltiplos ruídos simultâneos: barulho do ambiente hospitalar, uso de jargões técnicos, cansaço do emissor (profissional) e medo/dor do receptor (família)."
        },
        {
          titulo: "3. Como corrigir na prática em saúde",
          texto:
            "Alinhar expressão corporal e tom de voz calmo, traduzir termos técnicos para linguagem clara, praticar escuta ativa e pedir que a família repita o que entendeu — garantindo adesão, segurança do paciente e menos conflitos."
        }
      ]
    },
    {
      id: "sm-q17",
      blocoId: "sm-bloco-4",
      tipo: "aberta",
      etiqueta: "Dinâmica Rápida • Caso 2",
      slideRef: "Slides 4 a 11 e 36",
      enunciado:
        "Um colega da equipe faz dois plantões seguidos há meses, dorme mal, está sempre irritado e sem concentração, mas repete: 'Todo mundo aqui vive exausto, isso é normal — não vou reclamar para não parecer fraco'. Que armadilhas estudadas na aula aparecem nessa fala e como a equipe pode agir?",
      dica:
        "Conecte os mitos sobre saúde mental ('fraqueza'), o Slide 11 ('Sinais de Atenção') e a postura empática da Inteligência Emocional.",
      passosExplicacao: [
        {
          titulo: "1. Mitos + Normalização do adoecimento coletivo",
          texto:
            "Rotular sofrimento como 'fraqueza' reforça o estigma (Slides 4–9). Além disso, achar normal estar sempre esgotado porque todos ao redor estão iguais camufla os sinais diários de alerta e abre caminho para exaustão crônica, ansiedade paralisante ou Burnout (Slide 11)."
        },
        {
          titulo: "2. Papel da Dimensão Intrapessoal da IE",
          texto:
            "O primeiro passo de proteção é o Autoconhecimento Emocional (reconhecer e dar nome ao próprio esgotamento) aliado à Autorregulação (respeitar limites, buscar pausas e cuidado antes do colapso)."
        },
        {
          titulo: "3. Acolhimento empático na equipe",
          texto:
            "Em vez de minimizar ou julgar, acolher com Empatia ('Eu sinto com você' — escuta ativa e validação do cansaço real) e incentivar apoio profissional e reorganização possível da rotina."
        }
      ]
    },
    {
      id: "sm-q18",
      blocoId: "sm-bloco-4",
      tipo: "aberta",
      etiqueta: "Dinâmica Rápida • Caso 3",
      slideRef: "Slides 27, 28 e 36",
      enunciado:
        "Na triagem ou no balcão da farmácia, um paciente irritado pela espera levanta a voz com você. Na hora, você sente o coração disparar, o maxilar travar e o rosto esquentar. Diferencie o que está acontecendo no corpo vs. na mente e explique quais pilares da Inteligência Emocional evitam uma discussão no setor.",
      dica:
        "Separe Emoção (corpo, breve) de Sentimento (mente, duradouro) e pense na sequência: perceber em mim → regular em mim → responder assertivamente ao outro.",
      passosExplicacao: [
        {
          titulo: "1. Emoção vs. Sentimento nessa situação",
          texto:
            "Coração disparado, maxilar travado e calor no rosto são EMOÇÃO (reação corporal breve a um estímulo, via sistema nervoso e musculoesquelético — raiva/alerta). Se isso se prolongar em rancor ou hostilidade depois do episódio, torna-se um SENTIMENTO (interpretação mental duradoura)."
        },
        {
          titulo: "2. Autoconhecimento + Autorregulação (Intrapessoal)",
          texto:
            "Primeiro o Autoconhecimento Emocional ('estou sentindo raiva agora'); logo em seguida a Autorregulação — aplicar uma pausa estratégica (respirar antes de falar) e reavaliação cognitiva ('ele está descontando a dor e o cansaço da espera, não é pessoal')."
        },
        {
          titulo: "3. Empatia + Relacionamento Interpessoal (Interpessoal)",
          texto:
            "Responder com comunicação assertiva, tom de voz baixo e firme, validando o incômodo da espera ('eu entendo que esperar com dor é desgastante, vamos resolver seu atendimento agora') — desarmando o conflito com profissionalismo e segurança."
        }
      ]
    }
  ]
});
