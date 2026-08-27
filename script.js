const STORAGE_KEY = "roleta-biblica-tesouros-v2";

const WHEELS = {
  500: [
    { type: "points", label: "75", value: 75 },
    { type: "points", label: "25", value: 25 },
    { type: "points", label: "100", value: 100 },
    { type: "transfer", label: "Transferir\nTesouro", value: 100 },
    { type: "points", label: "50", value: 50 },
    { type: "points", label: "125", value: 125 },
    { type: "points", label: "25", value: 25 },
    { type: "recover", label: "Recuperar\nTesouro Perdido", value: null },
    { type: "points", label: "100", value: 100 },
    { type: "points", label: "75", value: 75 },
    { type: "points", label: "150", value: 150 },
    { type: "points", label: "50", value: 50 },
  ],
  1000: [
    { type: "points", label: "100", value: 100 },
    { type: "points", label: "50", value: 50 },
    { type: "points", label: "175", value: 175 },
    { type: "transfer", label: "Transferir\nTesouro", value: 100 },
    { type: "points", label: "75", value: 75 },
    { type: "points", label: "150", value: 150 },
    { type: "points", label: "100", value: 100 },
    { type: "recover", label: "Recuperar\nTesouro Perdido", value: null },
    { type: "points", label: "200", value: 200 },
    { type: "points", label: "75", value: 75 },
    { type: "points", label: "125", value: 125 },
    { type: "points", label: "50", value: 50 },
  ],
};

const QUESTION_BANK = [
  {
    id: "moises",
    answer: "Moisés",
    hints: [
      "DICA 1: Sua sobrevivência nos primeiros meses de vida dependia de permanecer escondido.",
      "DICA 2: Recebeu educação privilegiada, embora não pertencesse originalmente àquela família.",
      "DICA 3: Relutou em aceitar uma importante designação dada por Jeová.",
      "DICA 4: Liderou os israelitas na saída do Egito.",
      "DICA 5: Jeová o incentivou diretamente quando ele se sentiu incapaz de falar. — Êxodo 4:12.",
    ],
  },
  {
    id: "davi",
    answer: "Davi",
    hints: [
      "DICA 1: Nem todos acreditavam que ele seria escolhido para uma grande responsabilidade.",
      "DICA 2: Demonstrava confiança em Jeová desde a juventude.",
      "DICA 3: Escreveu muitos cânticos inspirados.",
      "DICA 4: Derrotou Golias.",
      "DICA 5: Essa expressão aparece em um salmo muito conhecido que fala sobre Jeová como Pastor. — Salmo 23:1.",
    ],
  },
  {
    id: "ester",
    answer: "Ester",
    hints: [
      "DICA 1: Viveu longe da terra de seus antepassados.",
      "DICA 2: Escondeu sua origem por um período de tempo.",
      "DICA 3: Arriscou a própria vida para ajudar outros.",
      "DICA 4: Tornou-se rainha no Império Persa.",
      "DICA 5: Seu nome aparece em um livro bíblico que leva o mesmo nome dela.",
    ],
  },
  {
    id: "daniel",
    answer: "Daniel",
    hints: [
      "DICA 1: Permaneceu fiel mesmo vivendo entre pessoas de outra nação.",
      "DICA 2: Recebeu entendimento especial para revelar assuntos ocultos.",
      "DICA 3: Continuou adorando a Jeová apesar de uma lei contrária.",
      "DICA 4: Foi lançado numa cova de leões.",
      "DICA 5: Seu nome aparece em um livro bíblico que relata sua fidelidade em Babilônia",
    ],
  },
  {
    id: "noe",
    answer: "Noé",
    hints: [
      "DICA 1: Viveu numa época em que a violência era comum.",
      "DICA 2: Recebeu instruções detalhadas para realizar uma tarefa incomum.",
      "DICA 3: Demonstrou fé por muitos anos antes de ver o resultado.",
      "DICA 4: Sobreviveu ao Dilúvio com sua família.",
      "DICA 5: Obedeceu a Jeová em uma obra que resultou na preservação da vida",
    ],
  },
  {
    id: "rute",
    answer: "Rute",
    hints: [
      "DICA 1: Não nasceu entre o povo de Israel.",
      "DICA 2: Escolheu permanecer ao lado de uma parente idosa em vez de voltar para sua terra.",
      "DICA 3: Ficou conhecida por sua lealdade e amor.",
      "DICA 4: Casou-se com Boaz.",
      "DICA 5: 'Seu povo será o meu povo, e seu Deus, será o meu Deus.'",
    ],
  },
  {
    id: "jose",
    answer: "José",
    hints: [
      "DICA 1: Recebeu sonhos que indicavam acontecimentos futuros.",
      "DICA 2: Sofreu injustiças apesar de procurar fazer o que era correto.",
      "DICA 3: Passou da condição de escravo para uma posição de grande autoridade.",
      "DICA 4: Tornou-se governador do Egito abaixo apenas de Faraó.",
      "DICA 5: Jeová transformou o que parecia mal em algo bom. — Gênesis 50:20.",
    ],
  },
  {
    id: "samuel",
    answer: "Samuel",
    hints: [
      "DICA 1: Sua mãe fez um voto especial relacionado ao seu serviço a Jeová.",
      "DICA 2: Cresceu em um local dedicado à adoração.",
      "DICA 3: Recebeu uma mensagem importante ainda jovem.",
      "DICA 4: Foi profeta e juiz em Israel.",
      "DICA 5: Ouviu o chamado de Jeová ainda quando era menino. — 1 Samuel 3.",
    ],
  },
  {
    id: "jonas",
    answer: "Jonas",
    hints: [
      "DICA 1: Recebeu uma missão para um povo estrangeiro.",
      "DICA 2: Tentou evitar a responsabilidade que Jeová lhe deu.",
      "DICA 3: Aprendeu uma importante lição sobre misericórdia.",
      "DICA 4: Passou três dias dentro de um grande peixe.",
      "DICA 5: Pregou uma mensagem de aviso aos habitantes de Nínive.",
    ],
  },
  {
    id: "maria",
    answer: "Maria",
    hints: [
      "DICA 1: Demonstrou humildade diante de uma designação extraordinária.",
      "DICA 2: Recebeu uma visita de um mensageiro celestial.",
      "DICA 3: Presenciou acontecimentos profetizados muitos séculos antes.",
      "DICA 4: Foi a mãe de Jesus.",
      "DICA 5: Aceitou uma designação única na história da humanidade. — Lucas 1.",
    ],
  },
  {
    id: "pedro",
    answer: "Pedro",
    hints: [
      "DICA 1: Trabalhava em parceria com familiares antes de seguir Jesus.",
      "DICA 2: Demonstrava forte iniciativa, embora às vezes agisse impulsivamente.",
      "DICA 3: Recebeu uma importante designação entre os discípulos.",
      "DICA 4: Negou Jesus três vezes antes de se tornar um destacado apóstolo.",
      "DICA 5: Tornou-se um dos apóstolos mais destacados do cristianismo primitivo. — João 21.",
    ],
  },
  {
    id: "paulo",
    answer: "Paulo",
    hints: [
      "DICA 1: Tinha grande conhecimento das Escrituras desde antes de se tornar cristão.",
      "DICA 2: Inicialmente se opôs aos seguidores de Cristo.",
      "DICA 3: Realizou extensas viagens para fortalecer congregações.",
      "DICA 4: Foi apóstolo para as nações.",
      "DICA 5: Escreveu várias cartas que fazem parte das Escrituras Gregas. — Atos 9.",
    ],
  },
  {
    id: "abraao",
    answer: "Abraão",
    hints: [
      "DICA 1: Morava em uma cidade importante da antiguidade antes de partir para uma terra desconhecida.",
      "DICA 2: Recebeu promessas que envolveriam todas as famílias da terra.",
      "DICA 3: Foi declarado justo por causa de sua fé.",
      "DICA 4: Esteve disposto a oferecer seu filho em obediência a Jeová.",
      "DICA 5: É conhecido como pai daqueles que demonstram fé. — Gênesis 22.",
    ],
  },
  {
    id: "sara",
    answer: "Sara",
    hints: [
      "DICA 1: Teve seu nome mudado por orientação divina.",
      "DICA 2: Acompanhou seu marido em longas viagens.",
      "DICA 3: Inicialmente achou difícil acreditar em uma promessa recebida.",
      "DICA 4: Tornou-se mãe quando já era muito idosa.",
      "DICA 5: Recebeu um filho quando isso parecia humanamente impossível. — Gênesis 18.",
    ],
  },
  {
    id: "gideao",
    answer: "Gideão",
    hints: [
      "DICA 1: Sentia-se pequeno diante da missão que recebeu.",
      "DICA 2: Pediu evidências para fortalecer sua confiança.",
      "DICA 3: Sua vitória não dependia da quantidade de soldados.",
      "DICA 4: Liderou apenas 300 homens em uma batalha decisiva.",
      "DICA 5: Venceu um exército muito maior com a ajuda de Jeová. — Juízes 7.",
    ],
  },
  {
    id: "debora",
    answer: "Débora",
    hints: [
      "DICA 1: Costumava resolver questões importantes para o povo.",
      "DICA 2: Exerceu uma função incomum em Israel.",
      "DICA 3: Incentivou um líder militar a agir com coragem.",
      "DICA 4: Participou da libertação de Israel da opressão cananeia.",
      "DICA 5: Foi uma das poucas mulheres que serviram como juíza em Israel. — Juízes 4.",
    ],
  },
  {
    id: "elias",
    answer: "Elias",
    hints: [
      "DICA 1: Viveu durante um dos períodos mais difíceis da adoração verdadeira em Israel.",
      "DICA 2: Recebeu sustento de uma forma inesperada durante um período de seca.",
      "DICA 3: Enfrentou sozinho um grande grupo de opositores.",
      "DICA 4: Demonstrou que Jeová é o verdadeiro Deus diante de uma multidão.",
      "DICA 5: Ficou conhecido pelo desafio realizado no monte Carmelo. — 1 Reis 18.",
    ],
  },
  {
    id: "eliseu",
    answer: "Eliseu",
    hints: [
      "DICA 1: Trabalhava no campo antes de receber uma designação especial.",
      "DICA 2: Tornou-se companheiro de um importante profeta.",
      "DICA 3: Pediu uma porção dobrada de espírito.",
      "DICA 4: Realizou diversos milagres durante seu ministério.",
      "DICA 5: Deu continuidade ao trabalho profético de Elias. — 2 Reis 2.",
    ],
  },
  {
    id: "jo",
    answer: "Jó",
    hints: [
      "DICA 1: Era conhecido por sua boa reputação e conduta exemplar.",
      "DICA 2: Passou por perdas sucessivas em um curto período.",
      "DICA 3: Foi alvo de acusações injustas de pessoas próximas.",
      "DICA 4: Manteve sua integridade apesar de intenso sofrimento.",
      "DICA 5: Permaneceu fiel mesmo enfrentando grande sofrimento.",
    ],
  },
  {
    id: "timoteo",
    answer: "Timóteo",
    hints: [
      "DICA 1: Recebeu treinamento espiritual desde a infância.",
      "DICA 2: Era mais jovem do que muitos que servia.",
      "DICA 3: Tornou-se um colaborador de confiança de um apóstolo.",
      "DICA 4: Recebeu cartas que fazem parte das Escrituras.",
      "DICA 5: Foi incentivado a ser exemplo apesar da juventude. — 1 Timóteo 4.",
    ],
  },
  {
    id: "lo",
    answer: "Ló",
    hints: [
      "DICA 1: Escolheu uma região que parecia muito promissora.",
      "DICA 2: Morou perto de pessoas conhecidas por sua má conduta.",
      "DICA 3: Recebeu visitantes incomuns pouco antes de uma tragédia.",
      "DICA 4: Escapou de uma cidade que seria destruída.",
      "DICA 5: Foi avisado para fugir antes da destruição de Sodoma. — Gênesis 19.",
    ],
  },
  {
    id: "marta",
    answer: "Marta",
    hints: [
      "DICA 1: Sua casa era frequentemente visitada por Jesus.",
      "DICA 2: Preocupava-se muito em cuidar dos convidados.",
      "DICA 3: Teve uma conversa marcante sobre a ressurreição.",
      "DICA 4: Era irmã de duas pessoas mencionadas diversas vezes nos Evangelhos.",
      "DICA 5: Expressou fé em Jesus como o Cristo. — João 11.",
    ],
  },
  {
    id: "lazaro",
    answer: "Lázaro",
    hints: [
      "DICA 1: Morava em uma aldeia próxima de Jerusalém.",
      "DICA 2: Tinha duas irmãs que eram amigas de Jesus.",
      "DICA 3: Sua situação levou muitas pessoas a testemunharem um grande milagre.",
      "DICA 4: Sua volta à vida aumentou ainda mais a fama de Jesus.",
      "DICA 5: Foi ressuscitado por Jesus diante de muitas testemunhas. — João 11.",
    ],
  },
  {
    id: "adao",
    answer: "Adão",
    hints: [
      "DICA 1: Recebeu uma responsabilidade única logo após ser criado.",
      "DICA 2: Deu nome a muitos seres vivos.",
      "DICA 3: Viveu em um lugar de perfeita beleza.",
      "DICA 4: Foi o primeiro ser humano.",
      "DICA 5: Foi formado por Jeová e recebeu responsabilidades no jardim do Éden. — Gênesis 2:7.",
    ],
  },
  {
    id: "eva",
    answer: "Eva",
    hints: [
      "DICA 1: Sua criação ocorreu de uma maneira diferente da maioria das pessoas.",
      "DICA 2: Recebeu uma importante responsabilidade familiar.",
      "DICA 3: Viveu em um jardim preparado por Jeová.",
      "DICA 4: Foi a primeira mulher.",
      "DICA 5:Tornou-se a primeira mãe da humanidade após ser criada por Jeová. — Gênesis 3:20.",
    ],
  },
  {
    id: "abel",
    answer: "Abel",
    hints: [
      "DICA 1: Escolheu uma ocupação diferente da de seu irmão.",
      "DICA 2: Sua adoração agradou a Jeová.",
      "DICA 3: Demonstrou fé apesar de viver em uma família imperfeita.",
      "DICA 4: Foi vítima da inveja de um parente próximo.",
      "DICA 5: Ofereceu a Jeová um sacrifício que demonstrava fé. — Hebreus 11:4.",
    ],
  },
  {
    id: "caim",
    answer: "Caim",
    hints: [
      "DICA 1: Trabalhou cultivando a terra.",
      "DICA 2: Recebeu um aviso de Jeová sobre um perigo espiritual.",
      "DICA 3: Permitiu que sentimentos errados controlassem suas ações.",
      "DICA 4: Tornou-se o primeiro homicida.",
      "DICA 5: Ignorou o aviso de Jeová e permitiu que sentimentos errados o dominassem. — Gênesis 4:7.",
    ],
  },
  {
    id: "enoque",
    answer: "Enoque",
    hints: [
      "DICA 1: Viveu antes do Dilúvio.",
      "DICA 2: Destacou-se em uma época de crescente maldade.",
      "DICA 3: Falou corajosamente sobre o julgamento divino.",
      "DICA 4: Teve uma amizade especial com Jeová.",
      "DICA 5: Manteve uma amizade especial com Jeová em uma época de crescente maldade. — Gênesis 5:24.",
    ],
  },
  {
    id: "sem",
    answer: "Sem",
    hints: [
      "DICA 1: Sobreviveu a um dos maiores acontecimentos da história humana.",
      "DICA 2: Pertencia a uma família que recebeu proteção especial.",
      "DICA 3: Presenciou uma nova fase para a humanidade.",
      "DICA 4: Era filho de Noé.",
      "DICA 5: Sobreviveu ao Dilúvio junto com sua família. — Gênesis 5:32.",
    ],
  },
  {
    id: "isaque",
    answer: "Isaque",
    hints: [
      "DICA 1: Seu nascimento parecia impossível do ponto de vista humano.",
      "DICA 2: Cresceu vendo exemplos de forte fé.",
      "DICA 3: Participou de um acontecimento marcante em uma montanha.",
      "DICA 4: Era filho de Abraão e Sara.",
      "DICA 5: Seu nascimento cumpriu uma promessa feita por Jeová. — Gênesis 17:19.",
    ],
  },
  {
    id: "rebeca",
    answer: "Rebeca",
    hints: [
      "DICA 1: Demonstrou hospitalidade a um viajante desconhecido.",
      "DICA 2: Tomou uma decisão que mudou sua vida.",
      "DICA 3: Casou-se com alguém que nunca havia visto.",
      "DICA 4: Tornou-se esposa de Isaque.",
      "DICA 5: Demonstrou generosidade e disposição para servir. — Gênesis 24:58.",
    ],
  },
  {
    id: "jaco",
    answer: "Jacó",
    hints: [
      "DICA 1: Recebeu um novo nome mais tarde na vida.",
      "DICA 2: Trabalhou muitos anos para formar sua família.",
      "DICA 3: Teve um sonho envolvendo seres celestiais.",
      "DICA 4: Tornou-se pai das doze tribos de Israel.",
      "DICA 5: Recebeu o nome Israel após uma experiência marcante. — Gênesis 32:28.",
    ],
  },
  {
    id: "esau",
    answer: "Esaú",
    hints: [
      "DICA 1: Gostava de atividades ao ar livre.",
      "DICA 2: Fez uma troca que teve consequências duradouras.",
      "DICA 3: Era irmão gêmeo de uma figura importante da história bíblica.",
      "DICA 4: Vendeu seu direito de primogenitura.",
      "DICA 5: Trocou um privilégio valioso por algo momentâneo. — Gênesis 25:33.",
    ],
  },
  {
    id: "raquel",
    answer: "Raquel",
    hints: [
      "DICA 1: Era muito estimada por alguém que trabalhou anos para se casar com ela.",
      "DICA 2: Viveu em uma família marcada por rivalidades.",
      "DICA 3: Tornou-se mãe de dois filhos que tiveram destaque na história de Israel.",
      "DICA 4: Foi esposa de Jacó.",
      "DICA 5: Recebeu a bênção de ter filhos após um longo período de espera. — Gênesis 30:22.",
    ],
  },
  {
    id: "lia",
    answer: "Lia",
    hints: [
      "DICA 1: Seu casamento aconteceu em circunstâncias inesperadas.",
      "DICA 2: Teve vários filhos que se tornaram antepassados de tribos de Israel.",
      "DICA 3: Expressou gratidão a Jeová em diversas ocasiões.",
      "DICA 4: Era irmã de Raquel.",
      "DICA 5: Demonstrou gratidão a Jeová em diferentes momentos da vida. — Gênesis 29:35.",
    ],
  },
  {
    id: "benjamim",
    answer: "Benjamim",
    hints: [
      "DICA 1: Seu nascimento esteve ligado a um momento triste para sua família.",
      "DICA 2: Era o filho mais novo de seu pai.",
      "DICA 3: Recebeu grande atenção de um irmão que ocupava posição importante no Egito.",
      "DICA 4: Era irmão de José.",
      "DICA 5: Foi o filho mais novo de Jacó e teve grande importância para sua família. — Gênesis 42:13.",
    ],
  },
  {
    id: "arao",
    answer: "Arão",
    hints: [
      "DICA 1: Serviu como porta-voz de alguém que se sentia inseguro para falar.",
      "DICA 2: Presenciou acontecimentos extraordinários no Egito.",
      "DICA 3: Recebeu uma importante designação religiosa.",
      "DICA 4: Foi o primeiro sumo sacerdote de Israel.",
      "DICA 5: Serviu como porta-voz de Moisés diante do povo e de Faraó. — Êxodo 4:16.",
    ],
  },
  {
    id: "miria",
    answer: "Miriã",
    hints: [
      "DICA 1: Demonstrou iniciativa ainda quando era jovem.",
      "DICA 2: Acompanhou de perto um acontecimento envolvendo um bebê em perigo.",
      "DICA 3: Participou de celebrações após uma grande libertação.",
      "DICA 4: Era irmã de Moisés.",
      "DICA 5: Participou da celebração após a libertação de Israel no mar Vermelho. — Êxodo 15:20.",
    ],
  },
  {
    id: "josue",
    answer: "Josué",
    hints: [
      "DICA 1: Serviu durante anos ao lado de um importante líder.",
      "DICA 2: Demonstrou confiança em Jeová quando muitos tiveram medo.",
      "DICA 3: Recebeu a responsabilidade de conduzir uma nação.",
      "DICA 4: Liderou Israel na entrada na Terra Prometida.",
      "DICA 5: Foi encorajado a ser forte e corajoso ao liderar o povo de Jeová.",
    ],
  },
  {
    id: "raabe",
    answer: "Raabe",
    hints: [
      "DICA 1: Morava em uma cidade que enfrentaria um grande julgamento.",
      "DICA 2: Demonstrou fé apesar de não fazer parte originalmente do povo de Israel.",
      "DICA 3: Ajudou visitantes que estavam em uma missão importante.",
      "DICA 4: Foi poupada quando Jericó caiu.",
      "DICA 5: Demonstrou fé em Jeová ao proteger os espias israelitas. — Josué 2:11.",
    ],
  },
  {
    id: "sansao",
    answer: "Sansão",
    hints: [
      "DICA 1: Seu nascimento foi anunciado antes que ele viesse ao mundo.",
      "DICA 2: Recebeu uma designação especial desde jovem.",
      "DICA 3: Ficou conhecido por sua força extraordinária.",
      "DICA 4: Derrotou muitos inimigos de Israel.",
      "DICA 5: Recebeu força extraordinária por meio do espírito de Jeová. — Juízes 13:25.",
    ],
  },
  {
    id: "jefte",
    answer: "Jefté",
    hints: [
      "DICA 1: Enfrentou rejeição dentro da própria família.",
      "DICA 2: Tornou-se líder apesar de um começo difícil.",
      "DICA 3: Foi chamado para ajudar Israel em um período de crise.",
      "DICA 4: Serviu como juiz em Israel.",
      "DICA 5: Liderou Israel depois de superar rejeição e dificuldades familiares. — Juízes 11:27.",
    ],
  },
  {
    id: "ana",
    answer: "Ana",
    hints: [
      "DICA 1: Enfrentou por muitos anos uma situação que lhe causava tristeza.",
      "DICA 2: Fez uma oração muito sincera a Jeová.",
      "DICA 3: Cumpriu fielmente uma promessa que havia feito.",
      "DICA 4: Foi mãe de Samuel.",
      "DICA 5: Foi atendida por Jeová depois de fazer uma oração sincera. — 1 Samuel 1.",
    ],
  },
  {
    id: "saul",
    answer: "Saul",
    hints: [
      "DICA 1: Inicialmente demonstrava humildade diante de uma grande responsabilidade.",
      "DICA 2: Recebeu uma designação importante por meio de um profeta.",
      "DICA 3: Permitiu que a desobediência prejudicasse seu relacionamento com Jeová.",
      "DICA 4: Foi o primeiro rei de Israel.",
      "DICA 5: Perdeu o favor de Jeová por causa da desobediência. — 1 Samuel 15:22.",
    ],
  },
  {
    id: "jonatas",
    answer: "Jônatas",
    hints: [
      "DICA 1: Era filho de uma pessoa muito poderosa.",
      "DICA 2: Demonstrou coragem em batalhas importantes.",
      "DICA 3: Colocou a amizade acima de interesses pessoais.",
      "DICA 4: Foi amigo leal de Davi.",
      "DICA 5: Demonstrou amizade e lealdade extraordinárias. — 1 Samuel 18:1.",
    ],
  },
  {
    id: "nata",
    answer: "Natã",
    hints: [
      "DICA 1: Recebeu mensagens importantes de Jeová.",
      "DICA 2: Precisou transmitir uma repreensão a alguém muito influente.",
      "DICA 3: Demonstrou coragem ao falar a verdade.",
      "DICA 4: Foi profeta nos dias de Davi.",
      "DICA 5: Transmitiu com coragem uma mensagem de Jeová a um rei. — 2 Samuel 12:7.",
    ],
  },
  {
    id: "salomao",
    answer: "Salomão",
    hints: [
      "DICA 1: Recebeu uma oportunidade incomum para fazer um pedido a Jeová.",
      "DICA 2: Ficou conhecido por uma qualidade que atraía pessoas de longe.",
      "DICA 3: Supervisionou uma construção muito importante.",
      "DICA 4: Foi rei de Israel.",
      "DICA 5: Recebeu de Jeová sabedoria extraordinária. — 1 Reis 3:9.",
    ],
  },
  {
    id: "roboao",
    answer: "Roboão",
    hints: [
      "DICA 1: Herdou uma posição de grande destaque.",
      "DICA 2: Recebeu conselhos de grupos diferentes.",
      "DICA 3: Sua decisão teve consequências para toda uma nação.",
      "DICA 4: Reinou após Salomão.",
      "DICA 5: Tomou uma decisão dura que dividiu o reino. — 1 Reis 12:14.",
    ],
  },
  {
    id: "jeroboao",
    answer: "Jeroboão",
    hints: [
      "DICA 1: Recebeu uma promessa relacionada ao governo de parte de uma nação.",
      "DICA 2: Teve a oportunidade de dar um bom exemplo ao povo.",
      "DICA 3: Tomou decisões que influenciaram muitos outros.",
      "DICA 4: Tornou-se rei do reino de dez tribos.",
      "DICA 5: Recebeu uma oportunidade importante, mas suas escolhas prejudicaram o povo. — 1 Reis 11:38.",
    ],
  },
  {
    id: "acabe",
    answer: "Acabe",
    hints: [
      "DICA 1: Governou durante um período difícil para a adoração verdadeira.",
      "DICA 2: Sofreu forte influência dentro da própria casa.",
      "DICA 3: Entrou em conflito com um importante profeta.",
      "DICA 4: Foi rei de Israel.",
      "DICA 5: Ficou conhecido por fazer o que era mau aos olhos de Jeová. — 1 Reis 21:25.",
    ],
  },
  {
    id: "jezabel",
    answer: "Jezabel",
    hints: [
      "DICA 1: Incentivou práticas contrárias à adoração verdadeira.",
      "DICA 2: Exerceu grande influência sobre um governante.",
      "DICA 3: Opos-se aos servos de Jeová.",
      "DICA 4: Era esposa do rei Acabe.",
      "DICA 5: Promoveu a adoração falsa e se opôs aos servos de Jeová. — 1 Reis 18.",
    ],
  },
  {
    id: "obadias",
    answer: "Obadias",
    hints: [
      "DICA 1: Serviu em uma posição importante dentro do governo.",
      "DICA 2: Demonstrou coragem em tempos perigosos.",
      "DICA 3: Protegeu adoradores de Jeová quando suas vidas estavam ameaçadas.",
      "DICA 4: Viveu nos dias de Acabe.",
      "DICA 5: Protegeu profetas de Jeová em uma época perigosa. — 1 Reis 18:13.",
    ],
  },
  {
    id: "ezequias",
    answer: "Ezequias",
    hints: [
      "DICA 1: Promoveu mudanças positivas na adoração verdadeira.",
      "DICA 2: Enfrentou ameaças de uma potência mundial.",
      "DICA 3: Recorreu a Jeová em momentos de grande pressão.",
      "DICA 4: Foi rei de Judá.",
      "DICA 5: Depositou confiança em Jeová diante de uma ameaça poderosa. — 2 Reis 18:5.",
    ],
  },
  {
    id: "josias",
    answer: "Josias",
    hints: [
      "DICA 1: Assumiu uma grande responsabilidade ainda muito jovem.",
      "DICA 2: Demonstrou interesse pela adoração verdadeira desde cedo.",
      "DICA 3: Promoveu uma ampla restauração espiritual em sua nação.",
      "DICA 4: Foi rei de Judá.",
      "DICA 5: Promoveu uma grande restauração da adoração verdadeira a Jeová. — 2 Reis 23:25.",
    ],
  },
  {
    id: "isaias",
    answer: "Isaías",
    hints: [
      "DICA 1: Recebeu uma visão impressionante envolvendo o trono celestial.",
      "DICA 2: Serviu durante o reinado de vários reis.",
      "DICA 3: Registrou muitas profecias sobre o Messias.",
      "DICA 4: Foi profeta em Judá.",
      "DICA 5: Aceitou prontamente uma designação dada por Jeová.",
    ],
  },
  {
    id: "jeremias",
    answer: "Jeremias",
    hints: [
      "DICA 1: Sentia-se jovem e inexperiente para a missão que recebeu.",
      "DICA 2: Transmitiu mensagens difíceis durante muitos anos.",
      "DICA 3: Continuou fiel apesar da oposição constante.",
      "DICA 4: Foi profeta antes da destruição de Jerusalém.",
      "DICA 5: Continuou transmitindo mensagens de Jeová apesar da oposição.",
    ],
  },
  {
    id: "ezequiel",
    answer: "Ezequiel",
    hints: [
      "DICA 1: Recebeu visões extraordinárias enquanto estava longe de sua terra.",
      "DICA 2: Usou ilustrações e encenações para transmitir mensagens.",
      "DICA 3: Profetizou durante o exílio babilônico.",
      "DICA 4: Viu uma visão de um vale cheio de ossos.",
      "DICA 5: Recebeu visões marcantes de Jeová durante o exílio babilônico.",
    ],
  },
  {
    id: "oseias",
    answer: "Oséias",
    hints: [
      "DICA 1: Sua própria vida serviu como ilustração de uma mensagem espiritual.",
      "DICA 2: Transmitiu advertências ao reino de Israel.",
      "DICA 3: Destacou o amor leal de Jeová.",
      "DICA 4: Foi profeta do reino das dez tribos.",
      "DICA 5: Sua vida serviu como ilustração de uma mensagem de Jeová.",
    ],
  },
  {
    id: "joel",
    answer: "Joel",
    hints: [
      "DICA 1: Descreveu uma devastação que afetou plantações e alimentos.",
      "DICA 2: Incentivou o povo a voltar para Jeová.",
      "DICA 3: Registrou uma importante profecia sobre o espírito santo.",
      "DICA 4: Foi profeta em Judá.",
      "DICA 5: Registrou uma profecia sobre o derramamento do espírito santo.",
    ],
  },
  {
    id: "amos",
    answer: "Amós",
    hints: [
      "DICA 1: Exercia uma ocupação simples antes de receber sua designação.",
      "DICA 2: Não pertencia originalmente ao grupo dos profetas.",
      "DICA 3: Denunciou injustiças e corrupção.",
      "DICA 4: Profetizou contra o reino de Israel.",
      "DICA 5: Defendeu a justiça de Jeová e denunciou a opressão.",
    ],
  },
  {
    id: "miqueias",
    answer: "Miqueias",
    hints: [
      "DICA 1: Viveu na mesma época de um profeta muito conhecido.",
      "DICA 2: Registrou detalhes sobre o local de nascimento do Messias.",
      "DICA 3: Falou contra a opressão e a injustiça.",
      "DICA 4: Foi profeta em Judá.",
      "DICA 5: Registrou detalhes proféticos relacionados ao Messias.",
    ],
  },
  {
    id: "naum",
    answer: "Naum",
    hints: [
      "DICA 1: Sua mensagem envolvia uma cidade famosa da antiguidade.",
      "DICA 2: Anunciou a queda de uma potência opressora.",
      "DICA 3: Destacou a justiça de Jeová.",
      "DICA 4: Profetizou contra Nínive.",
      "DICA 5: Anunciou a queda de uma potência opressora, destacando a justiça de Jeová.",
    ],
  },
  {
    id: "habacuque",
    answer: "Habacuque",
    hints: [
      "DICA 1: Fez perguntas sinceras a Jeová sobre acontecimentos difíceis.",
      "DICA 2: Recebeu respostas relacionadas a eventos futuros.",
      "DICA 3: Demonstrou confiança mesmo diante de circunstâncias adversas.",
      "DICA 4: Foi profeta em Judá.",
      "DICA 5: Demonstrou confiança em Jeová mesmo diante de circunstâncias difíceis.",
    ],
  },
  {
    id: "sofonias",
    answer: "Sofonias",
    hints: [
      "DICA 1: Viveu durante o reinado de um rei que promoveu reformas espirituais.",
      "DICA 2: Alertou sobre um período de julgamento divino.",
      "DICA 3: Incentivou as pessoas a buscar a justiça e a humildade.",
      "DICA 4: Foi profeta em Judá.",
      "DICA 5: Incentivou as pessoas mansas a buscar a Jeová.",
    ],
  },
  {
    id: "ageu",
    answer: "Ageu",
    hints: [
      "DICA 1: Serviu após o retorno dos judeus do exílio.",
      "DICA 2: Incentivou uma importante obra que havia sido interrompida.",
      "DICA 3: Exortou o povo a reorganizar suas prioridades.",
      "DICA 4: Ajudou a motivar a reconstrução do templo.",
      "DICA 5: Incentivou o povo de Jeová a reorganizar prioridades e reconstruir o templo.",
    ],
  },
  {
    id: "zacarias",
    answer: "Zacarias",
    hints: [
      "DICA 1: Recebeu várias visões simbólicas.",
      "DICA 2: Trabalhou junto com outro profeta após o exílio.",
      "DICA 3: Registrou profecias sobre o Messias.",
      "DICA 4: Incentivou a reconstrução do templo.",
      "DICA 5: Recebeu visões simbólicas de Jeová e incentivou a reconstrução do templo.",
    ],
  },
  {
    id: "malaquias",
    answer: "Malaquias",
    hints: [
      "DICA 1: Viveu após a reconstrução do templo.",
      "DICA 2: Corrigiu atitudes erradas entre sacerdotes e o povo.",
      "DICA 3: Falou sobre um mensageiro que prepararia o caminho.",
      "DICA 4: Foi um dos últimos profetas das Escrituras Hebraicas.",
      "DICA 5: Transmitiu mensagens corretivas de Jeová ao Seu povo.",
    ],
  },
  {
    id: "esdras",
    answer: "Esdras",
    hints: [
      "DICA 1: Tinha profundo conhecimento da Lei de Deus.",
      "DICA 2: Liderou um grupo em uma longa viagem.",
      "DICA 3: Trabalhou para fortalecer a espiritualidade do povo.",
      "DICA 4: Era sacerdote e escriba.",
      "DICA 5: Preparou o coração para estudar, praticar e ensinar a Lei de Jeová.",
    ],
  },
  {
    id: "neemias",
    answer: "Neemias",
    hints: [
      "DICA 1: Ocupava uma posição de confiança em uma corte estrangeira.",
      "DICA 2: Ficou profundamente triste ao receber certas notícias.",
      "DICA 3: Liderou um importante projeto apesar da oposição.",
      "DICA 4: Supervisionou a reconstrução dos muros de Jerusalém.",
      "DICA 5: Confiou na alegria de Jeová ao liderar a reconstrução dos muros. — Neemias 8:10.",
    ],
  },
  {
    id: "mordecai",
    answer: "Mordecai",
    hints: [
      "DICA 1: Criou uma jovem que mais tarde recebeu uma posição importante.",
      "DICA 2: Descobriu uma conspiração contra um governante.",
      "DICA 3: Recusou-se a prestar honra inadequada a um homem poderoso.",
      "DICA 4: Ajudou a salvar seu povo.",
      "DICA 5: Ajudou Ester a agir com coragem para salvar seu povo. — Ester 4:14.",
    ],
  },
  {
    id: "jose_marido_maria",
    answer: "José",
    hints: [
      "DICA 1: Trabalhava em uma profissão manual.",
      "DICA 2: Recebeu orientação divina por meio de sonhos.",
      "DICA 3: Protegeu sua família em circunstâncias perigosas.",
      "DICA 4: Foi o pai adotivo de Jesus.",
      "DICA 5: Obedeceu às orientações de Jeová e protegeu sua família. — Mateus 1:24.",
    ],
  },
  {
    id: "isabel",
    answer: "Isabel",
    hints: [
      "DICA 1: Era parente de uma mulher muito conhecida nas Escrituras Gregas Cristãs Cristãs.",
      "DICA 2: Servia a Jeová fielmente junto com seu marido.",
      "DICA 3: Teve um filho apesar da idade avançada.",
      "DICA 4: Foi mãe de João Batista.",
      "DICA 5: Reconheceu a bênção de Jeová em um nascimento inesperado. — Lucas 1:45.",
    ],
  },
  {
    id: "zacarias_pai_joao",
    answer: "Zacarias",
    hints: [
      "DICA 1: Servia regularmente em uma designação sagrada.",
      "DICA 2: Recebeu uma visita angelical enquanto realizava suas funções.",
      "DICA 3: Temporariamente perdeu a capacidade de falar.",
      "DICA 4: Foi pai de João Batista.",
      "DICA 5: Recebeu uma mensagem angelical sobre o nascimento de seu filho. — Lucas 1:13.",
    ],
  },
  {
    id: "joao_batista",
    answer: "João Batista",
    hints: [
      "DICA 1: Levava uma vida simples e incomum.",
      "DICA 2: Incentivava as pessoas ao arrependimento.",
      "DICA 3: Preparou o caminho para alguém maior do que ele.",
      "DICA 4: Batizou Jesus.",
      "DICA 5: Preparou o caminho para Jesus e destacou a importância do Messias.",
    ],
  },
  {
    id: "andre",
    answer: "André",
    hints: [
      "DICA 1: Tinha um irmão que se tornou muito conhecido entre os apóstolos.",
      "DICA 2: Antes de seguir Jesus, ouviu a mensagem de outro pregador.",
      "DICA 3: Gostava de levar pessoas até Jesus.",
      "DICA 4: Foi um dos primeiros apóstolos.",
      "DICA 5: Levou outras pessoas até Jesus logo depois de conhecê-lo. — João 1:41.",
    ],
  },
  {
    //parei aqui
    id: "tiago_filho_zebedeu",
    answer: "Tiago",
    hints: [
      "DICA 1: Trabalhava com familiares antes de seguir Jesus.",
      "DICA 2: Fazia parte de um grupo mais próximo do Mestre.",
      "DICA 3: Recebeu um apelido junto com seu irmão.",
      "DICA 4: Era filho de Zebedeu.",
      "DICA 5: Recebeu um apelido junto com seu irmão por causa de seu temperamento marcante. — Marcos 3:17.",
    ],
  },
  {
    id: "joao_apostolo",
    answer: "João",
    hints: [
      "DICA 1: Teve uma relação muito próxima com Jesus.",
      "DICA 2: Escreveu um Evangelho, cartas e um livro profético.",
      "DICA 3: Viveu mais tempo do que a maioria dos apóstolos.",
      "DICA 4: Recebeu a Revelação em uma ilha.",
      "DICA 5: Escreveu sobre o amor de Jeová e recebeu a Revelação.",
    ],
  },
  {
    id: "filipe",
    answer: "Filipe",
    hints: [
      "DICA 1: Foi chamado diretamente por Jesus.",
      "DICA 2: Apresentou um amigo ao Messias.",
      "DICA 3: Fez perguntas que levaram a importantes ensinamentos.",
      "DICA 4: Era um dos doze apóstolos.",
      "DICA 5: Convidou outros a conhecerem Jesus por si mesmos. — João 1:46.",
    ],
  },
  {
    id: "bartolomeu",
    answer: "Bartolomeu",
    hints: [
      "DICA 1: Também é conhecido por outro nome nos Evangelhos.",
      "DICA 2: Inicialmente tinha dúvidas sobre a origem do Messias.",
      "DICA 3: Recebeu um elogio incomum de Jesus.",
      "DICA 4: Era um dos doze apóstolos.",
      "DICA 5: Recebeu de Jesus um elogio por sua sinceridade. — João 1:47.",
    ],
  },
  {
    id: "tome",
    answer: "Tomé",
    hints: [
      "DICA 1: Ficou conhecido por uma reação específica a uma notícia extraordinária.",
      "DICA 2: Desejava evidências antes de aceitar certas informações.",
      "DICA 3: Mais tarde expressou forte convicção.",
      "DICA 4: Era um dos doze apóstolos.",
      "DICA 5: Passou de dúvida para forte convicção depois de ver evidências. — João 20:28.",
    ],
  },
  {
    id: "mateus",
    answer: "Mateus",
    hints: [
      "DICA 1: Trabalhava em uma profissão pouco apreciada por muitos judeus.",
      "DICA 2: Abandonou sua atividade para seguir Jesus.",
      "DICA 3: Registrou diversos detalhes sobre profecias cumpridas.",
      "DICA 4: Escreveu um dos Evangelhos.",
      "DICA 5: Abandonou sua profissão para seguir Jesus.",
    ],
  },
  {
    id: "tiago_filho_alfeu",
    answer: "Tiago",
    hints: [
      "DICA 1: É mencionado em listas dos apóstolos.",
      "DICA 2: Compartilha o mesmo nome de outro apóstolo mais conhecido.",
      "DICA 3: Poucos detalhes específicos sobre sua vida foram registrados.",
      "DICA 4: Era filho de Alfeu.",
      "DICA 5: É mencionado entre os apóstolos escolhidos por Jesus. — Mateus 10:3.",
    ],
  },
  {
    id: "judas_tadeu",
    answer: "Judas Tadeu",
    hints: [
      "DICA 1: Compartilhava um nome que poderia ser confundido com outro discípulo.",
      "DICA 2: Fez uma pergunta importante durante a última noite antes da morte de Jesus.",
      "DICA 3: Também era chamado por outro nome.",
      "DICA 4: Era um dos doze apóstolos.",
      "DICA 5: Fez uma pergunta importante durante a última noite de Jesus com os apóstolos. — João 14:22.",
    ],
  },
  {
    id: "simao_zeloso",
    answer: "Simão, o Zeloso",
    hints: [
      "DICA 1: Antes de seguir Jesus, era associado a um grupo com fortes convicções.",
      "DICA 2: Conviveu de perto com homens de origens muito diferentes da sua.",
      "DICA 3: Foi escolhido pessoalmente por Jesus.",
      "DICA 4: Era um dos doze apóstolos.",
      "DICA 5: Foi escolhido por Jesus para fazer parte dos doze apóstolos. — Lucas 6:15.",
    ],
  },
  {
    id: "matias",
    answer: "Matias",
    hints: [
      "DICA 1: Acompanhou de perto acontecimentos importantes do ministério de Jesus.",
      "DICA 2: Foi considerado para uma responsabilidade especial após a morte de um discípulo.",
      "DICA 3: Precisava atender requisitos específicos para sua designação.",
      "DICA 4: Foi escolhido para completar o grupo dos doze apóstolos.",
      "DICA 5: Foi escolhido para completar o grupo dos doze apóstolos. — Atos 1:26.",
    ],
  },
  {
    id: "estevao",
    answer: "Estêvão",
    hints: [
      "DICA 1: Era conhecido por sua fé e sabedoria.",
      "DICA 2: Realizou obras impressionantes entre o povo.",
      "DICA 3: Fez um discurso marcante diante de opositores.",
      "DICA 4: Foi o primeiro mártir cristão mencionado na Bíblia.",
      "DICA 5: Manteve a fé mesmo diante de forte oposição. — Atos 7:59.",
    ],
  },
  {
    id: "barnabe",
    answer: "Barnabé",
    hints: [
      "DICA 1: Recebeu um apelido que refletia sua personalidade.",
      "DICA 2: Ajudou irmãos que precisavam de encorajamento.",
      "DICA 3: Trabalhou por um período ao lado de Paulo.",
      "DICA 4: Foi missionário cristão do primeiro século.",
      "DICA 5: Ficou conhecido por encorajar e apoiar os irmãos. — Atos 4:36.",
    ],
  },
  {
    id: "silas",
    answer: "Silas",
    hints: [
      "DICA 1: Participou de viagens missionárias importantes.",
      "DICA 2: Enfrentou perseguição por causa de sua fé.",
      "DICA 3: Louvou a Jeová em circunstâncias difíceis.",
      "DICA 4: Foi companheiro de Paulo.",
      "DICA 5: Louvou a Jeová mesmo em circunstâncias difíceis. — Atos 16:25.",
    ],
  },
  {
    id: "lidia",
    answer: "Lídia",
    hints: [
      "DICA 1: Trabalhava com artigos de alto valor.",
      "DICA 2: Demonstrou hospitalidade aos servos de Jeová.",
      "DICA 3: Aceitou prontamente a mensagem cristã.",
      "DICA 4: Foi uma das primeiras cristãs da Europa mencionadas na Bíblia.",
      "DICA 5: Aceitou a mensagem cristã e demonstrou hospitalidade. — Atos 16:14.",
    ],
  },
  {
    id: "aquila",
    answer: "Áquila",
    hints: [
      "DICA 1: Trabalhava na mesma profissão de um conhecido apóstolo.",
      "DICA 2: Mudou de cidade devido a acontecimentos políticos.",
      "DICA 3: Serviu fielmente ao lado de sua esposa.",
      "DICA 4: Foi colaborador de Paulo.",
      "DICA 5: Serviu fielmente ao lado de sua esposa no apoio à congregação. — Atos 18:2.",
    ],
  },
  {
    id: "priscila",
    answer: "Priscila",
    hints: [
      "DICA 1: Trabalhou junto com seu marido no apoio à congregação cristã.",
      "DICA 2: Ajudou uma pessoa instruída a compreender melhor a verdade.",
      "DICA 3: Demonstrou hospitalidade e generosidade.",
      "DICA 4: Era esposa de Áquila.",
      "DICA 5: Ajudou outros a compreender melhor o caminho de Jeová. — Atos 18:26.",
    ],
  },
  {
    id: "epafrodito",
    answer: "Epafrodito",
    hints: [
      "DICA 1: Recebeu uma missão para ajudar um apóstolo preso.",
      "DICA 2: Ficou gravemente doente durante seu serviço.",
      "DICA 3: Demonstrou grande abnegação.",
      "DICA 4: Era colaborador de Paulo.",
      "DICA 5: Arriscou a própria saúde para cumprir uma missão cristã. — Filipenses 2:30.",
    ],
  },
  {
    id: "tito",
    answer: "Tito",
    hints: [
      "DICA 1: Recebeu importantes responsabilidades organizacionais.",
      "DICA 2: Trabalhou em congregações que enfrentavam desafios.",
      "DICA 3: Era um colaborador confiável de um apóstolo.",
      "DICA 4: Recebeu uma carta inspirada que leva seu nome.",
      "DICA 5: Recebeu responsabilidades importantes para fortalecer congregações.",
    ],
  },
  {
    id: "filemom",
    answer: "Filemom",
    hints: [
      "DICA 1: Era conhecido por sua fé e amor cristão.",
      "DICA 2: Sua casa servia como local de reunião para irmãos.",
      "DICA 3: Recebeu uma carta pessoal inspirada.",
      "DICA 4: Estava ligado à situação de Onésimo.",
      "DICA 5: Foi incentivado a demonstrar amor cristão em uma situação pessoal.",
    ],
  },
  {
    id: "onesimo",
    answer: "Onésimo",
    hints: [
      "DICA 1: Sua vida mudou drasticamente após conhecer a verdade cristã.",
      "DICA 2: Estava ligado a uma carta muito pessoal das Escrituras.",
      "DICA 3: Tornou-se valioso para alguém que antes não o conhecia.",
      "DICA 4: Foi associado a Filemom.",
      "DICA 5: Tornou-se útil no serviço cristão após mudar de vida. — Filemom 11.",
    ],
  },
  {
    id: "lucas",
    answer: "Lucas",
    hints: [
      "DICA 1: Acompanhou algumas viagens missionárias.",
      "DICA 2: Demonstrou grande interesse por detalhes históricos.",
      "DICA 3: Escreveu dois livros das Escrituras Gregas Cristãs Cristãs.",
      "DICA 4: Era médico.",
      "DICA 5: Foi conhecido como médico e companheiro de trabalho de Paulo. — Colossenses 4:14.",
    ],
  },
  {
    id: "marcos",
    answer: "Marcos",
    hints: [
      "DICA 1: Teve uma oportunidade de servir ao lado de missionários experientes.",
      "DICA 2: Cometeu erros, mas continuou útil no serviço a Jeová.",
      "DICA 3: Mais tarde recuperou a confiança de importantes irmãos.",
      "DICA 4: Escreveu um dos Evangelhos.",
      "DICA 5: Voltou a ser útil no ministério depois de dificuldades anteriores. — 2 Timóteo 4:11.",
    ],
  },
  {
    id: "cornelio",
    answer: "Cornélio",
    hints: [
      "DICA 1: Não era judeu de nascimento.",
      "DICA 2: Era conhecido por suas orações e generosidade.",
      "DICA 3: Recebeu uma visita incomum que mudou sua vida.",
      "DICA 4: Foi um dos primeiros gentios a se tornar cristão.",
      "DICA 5: Teve suas orações e generosidade lembradas por Jeová. — Atos 10:4.",
    ],
  },
  {
    id: "dorcas",
    answer: "Dorcas",
    hints: [
      "DICA 1: Era conhecida por suas boas obras.",
      "DICA 2: Ajudava pessoas necessitadas de maneira prática.",
      "DICA 3: Sua morte causou grande tristeza entre muitos irmãos.",
      "DICA 4: Voltou à vida por meio de um milagre.",
      "DICA 5: Era conhecida por boas ações e ajuda prática aos necessitados. — Atos 9:36.",
    ],
  },
  {
    id: "eunice",
    answer: "Eunice",
    hints: [
      "DICA 1: Exerceu forte influência espiritual sobre um jovem cristão.",
      "DICA 2: Foi elogiada por sua fé sincera.",
      "DICA 3: Transmitiu conhecimento das Escrituras desde a infância.",
      "DICA 4: Era mãe de Timóteo.",
      "DICA 5: Transmitiu fé sincera e conhecimento espiritual a Timóteo. — 2 Timóteo 1:5.",
    ],
  },
  {
    id: "loide",
    answer: "Lóide",
    hints: [
      "DICA 1: Seu exemplo influenciou gerações.",
      "DICA 2: Foi elogiada por sua fé genuína.",
      "DICA 3: Ajudou na formação espiritual de um servo cristão conhecido.",
      "DICA 4: Era avó de Timóteo.",
      "DICA 5: Deixou um exemplo de fé que influenciou sua família. — 2 Timóteo 1:5.",
    ],
  },
  {
    id: "febe",
    answer: "Febe",
    hints: [
      "DICA 1: Recebeu elogios por seu serviço fiel.",
      "DICA 2: Ajudou muitos irmãos de maneira prática.",
      "DICA 3: Era bem conhecida entre os cristãos do primeiro século.",
      "DICA 4: Servia na congregação de Cencreia.",
      "DICA 5: Ajudou muitos irmãos de maneira prática na congregação. — Romanos 16:2.",
    ],
  },
  {
    id: "melquisedeque",
    answer: "Melquisedeque",
    hints: [
      "DICA 1: Aparece brevemente em um relato muito antigo.",
      "DICA 2: Exerceu duas funções importantes ao mesmo tempo.",
      "DICA 3: Abençoou um homem de grande fé.",
      "DICA 4: Foi rei e sacerdote.",
      "DICA 5: Aparece como rei e sacerdote em um relato antigo. — Gênesis 14:18.",
    ],
  },
  {
    id: "zacarias_pai_joao",
    answer: "Zacarias",
    hints: [
      "DICA 1: Servia regularmente em uma importante função ligada à adoração.",
      "DICA 2: Recebeu uma mensagem surpreendente enquanto cumpria suas responsabilidades.",
      "DICA 3: Teve dificuldade em acreditar imediatamente no que ouviu.",
      "DICA 4: Foi pai de João Batista.",
      "DICA 5: Recebeu uma mensagem angelical sobre o nascimento de seu filho. — Lucas 1:13.",
    ],
  },
  {
    id: "elisabete",
    answer: "Elisabete",
    hints: [
      "DICA 1: Era conhecida por sua conduta justa diante de Jeová.",
      "DICA 2: Passou muitos anos sem ter filhos.",
      "DICA 3: Recebeu uma bênção inesperada já em idade avançada.",
      "DICA 4: Foi mãe de João Batista.",
      "DICA 5: Recebeu uma bênção inesperada depois de muitos anos sem filhos. — Lucas 1:25.",
    ],
  },
  {
    id: "joao_batista",
    answer: "João Batista",
    hints: [
      "DICA 1: Seu nascimento foi anunciado por um anjo.",
      "DICA 2: Levava uma vida simples e dedicada ao seu ministério.",
      "DICA 3: Preparou o caminho para alguém maior do que ele.",
      "DICA 4: Batizou Jesus.",
      "DICA 5: Preparou o caminho para Jesus e destacou a importância do Messias. — Mateus 3:2.",
    ],
  },
  {
    id: "andre",
    answer: "André",
    hints: [
      "DICA 1: Procurava sinceramente orientação espiritual.",
      "DICA 2: Inicialmente seguiu outro instrutor antes de conhecer Jesus.",
      "DICA 3: Rapidamente compartilhou boas notícias com um familiar próximo.",
      "DICA 4: Era irmão de Pedro.",
      "DICA 5: Levou outras pessoas até Jesus logo depois de conhecê-lo. — João 1:41.",
    ],
  },
  {
    id: "felipe_apostolo",
    answer: "Filipe",
    hints: [
      "DICA 1: Foi convidado diretamente para seguir Jesus.",
      "DICA 2: Gostava de ajudar outros a encontrar a verdade.",
      "DICA 3: Levou um amigo até Jesus.",
      "DICA 4: Era um dos doze apóstolos.",
      "DICA 5: Convidou outros a conhecerem Jesus por si mesmos. — João 1:46.",
    ],
  },
  {
    id: "bartolomeu",
    answer: "Bartolomeu",
    hints: [
      "DICA 1: Era conhecido também por outro nome nos Evangelhos.",
      "DICA 2: Foi apresentado a Jesus por um amigo.",
      "DICA 3: Recebeu elogios por sua sinceridade.",
      "DICA 4: Era um dos doze apóstolos.",
      "DICA 5: Recebeu de Jesus um elogio por sua sinceridade. — João 1:47.",
    ],
  },
  {
    id: "tome",
    answer: "Tomé",
    hints: [
      "DICA 1: Queria evidências antes de aceitar certas conclusões.",
      "DICA 2: Demonstrou coragem em momentos difíceis.",
      "DICA 3: Tornou-se conhecido por um episódio relacionado à dúvida.",
      "DICA 4: Era um dos doze apóstolos.",
      "DICA 5: Passou de dúvida para forte convicção depois de ver evidências. — João 20:28.",
    ],
  },
  {
    id: "tiago_filho_alfeu",
    answer: "Tiago, filho de Alfeu",
    hints: [
      "DICA 1: É mencionado menos vezes do que alguns outros discípulos.",
      "DICA 2: Pertencia ao grupo mais próximo de Jesus.",
      "DICA 3: Compartilhava o nome com outro apóstolo bem conhecido.",
      "DICA 4: Era um dos doze apóstolos.",
      "DICA 5: É mencionado entre os apóstolos escolhidos por Jesus. — Lucas 6:15.",
    ],
  },
  {
    id: "judas_tadeu",
    answer: "Judas Tadeu",
    hints: [
      "DICA 1: Tinha o mesmo primeiro nome de outra pessoa muito conhecida nos Evangelhos.",
      "DICA 2: Fez uma pergunta registrada durante uma conversa importante.",
      "DICA 3: Recebeu um nome adicional para diferenciá-lo.",
      "DICA 4: Era um dos doze apóstolos.",
      "DICA 5: Fez uma pergunta importante durante a última noite de Jesus com os apóstolos. — João 14:22.",
    ],
  },
  {
    id: "judas_iscariotes",
    answer: "Judas Iscariotes",
    hints: [
      "DICA 1: Recebeu uma responsabilidade relacionada a recursos materiais.",
      "DICA 2: Conviveu de perto com Jesus durante anos.",
      "DICA 3: Tomou uma decisão que trouxe graves consequências.",
      "DICA 4: Traiu Jesus.",
      "DICA 5: Tomou uma decisão que levou à traição de Jesus. — Mateus 26:46.",
    ],
  },
  {
    id: "caifas",
    answer: "Caifás",
    hints: [
      "DICA 1: Ocupava uma posição de grande influência religiosa.",
      "DICA 2: Participou de decisões relacionadas a Jesus.",
      "DICA 3: Fez uma declaração usada para justificar uma ação injusta.",
      "DICA 4: Era sumo sacerdote.",
      "DICA 5: Participou de decisões injustas contra Jesus. — João 11:50.",
    ],
  },
  {
    id: "gamaliel",
    answer: "Gamaliel",
    hints: [
      "DICA 1: Era respeitado por muitos em sua época.",
      "DICA 2: Demonstrou prudência diante de uma situação tensa.",
      "DICA 3: Seu conselho evitou uma ação precipitada.",
      "DICA 4: Foi instrutor de Paulo.",
      "DICA 5: Deu um conselho prudente em uma situação tensa. — Atos 5:38.",
    ],
  },
  {
    id: "ananias_damasco",
    answer: "Ananias",
    hints: [
      "DICA 1: Recebeu uma designação que inicialmente causou preocupação.",
      "DICA 2: Precisou ajudar alguém que tinha fama de perseguidor.",
      "DICA 3: Demonstrou fé ao obedecer rapidamente.",
      "DICA 4: Ajudou Saulo após sua conversão.",
      "DICA 5: Obedeceu apesar do medo e ajudou Saulo após sua conversão. — Atos 9:17.",
    ],
  },
  {
    id: "apolo",
    answer: "Apolo",
    hints: [
      "DICA 1: Era muito instruído e conhecia bem as Escrituras.",
      "DICA 2: Falava com entusiasmo sobre assuntos espirituais.",
      "DICA 3: Recebeu ajuda para compreender melhor certos ensinamentos.",
      "DICA 4: Tornou-se um cristão influente no primeiro século.",
      "DICA 5: Era instruído nas Escrituras e aceitou ajuda para aprender com mais exatidão. — Atos 18:24.",
    ],
  },
  {
    id: "jaazanias",
    answer: "Jaazanias",
    hints: [
      "DICA 1: Foi visto em uma visão envolvendo práticas de adoração erradas.",
      "DICA 2: Estava entre homens que participavam de atos condenados por Jeová.",
      "DICA 3: Sua atuação foi registrada durante uma inspeção simbólica do templo.",
      "DICA 4: É mencionado no livro de Ezequiel.",
      "DICA 5: Foi visto em uma visão ligada a práticas de adoração erradas. — Ezequiel 8:11.",
    ],
  },
  {
    id: "pelatias",
    answer: "Pelatias",
    hints: [
      "DICA 1: Foi identificado entre líderes que davam conselhos errados ao povo.",
      "DICA 2: Aparece em uma visão recebida por um profeta.",
      "DICA 3: Sua história está ligada a uma mensagem de julgamento.",
      "DICA 4: É mencionado no livro de Ezequiel.",
      "DICA 5: Aparece em uma visão relacionada a uma mensagem de julgamento. — Ezequiel 11:13.",
    ],
  },
  {
    id: "eutico",
    answer: "Êutico",
    hints: [
      "DICA 1: Participou de uma reunião cristã que se estendeu até tarde.",
      "DICA 2: Ficou sentado em um local elevado durante um discurso.",
      "DICA 3: Um incidente inesperado interrompeu a reunião.",
      "DICA 4: Caiu de uma janela.",
      "DICA 5: Adormeceu durante uma reunião que se estendeu até tarde. — Atos 20:9.",
    ],
  },
  {
    id: "trofimo",
    answer: "Trófimo",
    hints: [
      "DICA 1: Era companheiro de viagem de um apóstolo.",
      "DICA 2: Sua presença gerou uma acusação incorreta em Jerusalém.",
      "DICA 3: É citado poucas vezes nas Escrituras.",
      "DICA 4: Tinha origem em Éfeso.",
      "DICA 5: Sua presença foi usada como base para uma acusação falsa. — Atos 21:29.",
    ],
  },
  {
    id: "onesiforo",
    answer: "Onesíforo",
    hints: [
      "DICA 1: Demonstrou lealdade em tempos difíceis.",
      "DICA 2: Procurou diligentemente um servo de Jeová que estava preso.",
      "DICA 3: Recebeu elogios por sua coragem e apoio.",
      "DICA 4: Ajudou Paulo quando muitos se afastavam.",
      "DICA 5: Procurou Paulo com diligência e o reanimou em tempos difíceis. — 2 Timóteo 1:16.",
    ],
  },
  {
    id: "arquipo",
    answer: "Arquipo",
    hints: [
      "DICA 1: Recebeu uma exortação registrada em uma carta inspirada.",
      "DICA 2: Tinha uma responsabilidade relacionada ao ministério cristão.",
      "DICA 3: Seu nome aparece poucas vezes na Bíblia.",
      "DICA 4: É mencionado em Colossenses.",
      "DICA 5: Recebeu uma exortação para cumprir bem seu ministério. — Colossenses 4:17.",
    ],
  },
  {
    id: "epenetos",
    answer: "Epêneto",
    hints: [
      "DICA 1: Foi lembrado com carinho por um apóstolo.",
      "DICA 2: Está em uma lista de saudações cristãs.",
      "DICA 3: Tinha destaque por ter aceitado a verdade cedo.",
      "DICA 4: Foi um dos primeiros cristãos de sua região.",
      "DICA 5: Foi lembrado como um dos primeiros cristãos de sua região. — Romanos 16:5.",
    ],
  },
  {
    id: "urbano",
    answer: "Urbano",
    hints: [
      "DICA 1: É citado apenas em uma lista de saudações.",
      "DICA 2: Trabalhou junto com cristãos do primeiro século.",
      "DICA 3: Foi elogiado por sua colaboração.",
      "DICA 4: Seu nome aparece em Romanos.",
      "DICA 5: Foi lembrado como colaborador cristão. — Romanos 16:9.",
    ],
  },
  {
    id: "stakis",
    answer: "Estáquis",
    hints: [
      "DICA 1: É mencionado apenas uma vez nas Escrituras.",
      "DICA 2: Recebeu uma saudação afetuosa de um apóstolo.",
      "DICA 3: Seu nome aparece em uma lista de cristãos fiéis.",
      "DICA 4: Está em Romanos capítulo 16.",
      "DICA 5: Recebeu uma saudação afetuosa como irmão amado. — Romanos 16:9.",
    ],
  },
  {
    id: "trifena",
    answer: "Trifena",
    hints: [
      "DICA 1: É mencionada junto com outra serva fiel.",
      "DICA 2: Recebeu elogios por seu trabalho cristão.",
      "DICA 3: Seu nome aparece apenas uma vez.",
      "DICA 4: Faz parte das saudações de Romanos 16.",
      "DICA 5: Foi lembrada por trabalhar arduamente no Senhor. — Romanos 16:12.",
    ],
  },
  {
    id: "trifosa",
    answer: "Trifosa",
    hints: [
      "DICA 1: É citada ao lado de outra cristã fiel.",
      "DICA 2: Foi elogiada por seu esforço no serviço a Deus.",
      "DICA 3: Seu nome aparece apenas uma vez.",
      "DICA 4: Faz parte das saudações de Romanos 16.",
      "DICA 5: Foi lembrada por trabalhar arduamente no Senhor. — Romanos 16:12.",
    ],
  },
  {
    id: "persis",
    answer: "Pérside",
    hints: [
      "DICA 1: Foi elogiada por seu trabalho dedicado.",
      "DICA 2: Seu nome aparece em uma lista de saudações.",
      "DICA 3: É mencionada apenas uma vez nas Escrituras.",
      "DICA 4: Era cristã do primeiro século.",
      "DICA 5: Foi elogiada por seu trabalho dedicado no Senhor. — Romanos 16:12.",
    ],
  },
  {
    id: "quarto",
    answer: "Quarto",
    hints: [
      "DICA 1: Aparece no encerramento de uma carta inspirada.",
      "DICA 2: É mencionado apenas uma vez na Bíblia.",
      "DICA 3: Era conhecido como irmão na fé.",
      "DICA 4: Seu nome está em Romanos 16.",
      "DICA 5: Foi mencionado como irmão na fé no encerramento de uma carta. — Romanos 16:23.",
    ],
  },
  {
    id: "tertio",
    answer: "Tércio",
    hints: [
      "DICA 1: Participou da produção de uma carta inspirada.",
      "DICA 2: É mencionado apenas uma vez nas Escrituras.",
      "DICA 3: Também enviou saudações aos destinatários da carta.",
      "DICA 4: Registrou por escrito palavras de um apóstolo.",
      "DICA 5: Participou do registro escrito de uma carta inspirada. — Romanos 16:22.",
    ],
  },
  {
    id: "erasto",
    answer: "Erasto",
    hints: [
      "DICA 1: Exercia uma função pública importante.",
      "DICA 2: É mencionado poucas vezes nas Escrituras.",
      "DICA 3: Tinha ligação com o ministério do apóstolo Paulo.",
      "DICA 4: Servia na administração de uma cidade.",
      "DICA 5: Era conhecido por uma função pública importante. — Romanos 16:23.",
    ],
  },
  {
    id: "nicodemos",
    answer: "Nicodemos",
    hints: [
      "DICA 1: Era membro de um importante grupo religioso judaico.",
      "DICA 2: Procurou Jesus em uma ocasião pouco comum para fazer perguntas.",
      "DICA 3: Inicialmente demonstrou cautela ao expressar sua fé.",
      "DICA 4: Participou do sepultamento de Jesus.",
      "DICA 5: Procurou Jesus para aprender e depois demonstrou respeito por ele. — João 3:3.",
    ],
  },
  {
    id: "jose_arimateia",
    answer: "José de Arimateia",
    hints: [
      "DICA 1: Era respeitado entre os judeus de sua época.",
      "DICA 2: Aguardava o Reino de Deus.",
      "DICA 3: Demonstrou coragem após a morte de Jesus.",
      "DICA 4: Cedeu seu túmulo para o corpo de Jesus.",
      "DICA 5: Demonstrou coragem ao cuidar do corpo de Jesus. — Marcos 15:43.",
    ],
  },
  {
    id: "maria_madalena",
    answer: "Maria Madalena",
    hints: [
      "DICA 1: Foi uma das mulheres que apoiavam o ministério de Jesus.",
      "DICA 2: Permaneceu fiel em momentos difíceis.",
      "DICA 3: Esteve presente perto do local da execução de Jesus.",
      "DICA 4: Foi uma das primeiras pessoas a vê-lo após sua ressurreição.",
      "DICA 5: Foi anunciar aos discípulos que tinha visto o Senhor ressuscitado. — João 20:18.",
    ],
  },
  {
    id: "simeao",
    answer: "Simeão",
    hints: [
      "DICA 1: Era conhecido por sua justiça e devoção.",
      "DICA 2: Recebeu uma promessa relacionada ao Messias.",
      "DICA 3: Reconheceu uma criança especial ao vê-la no templo.",
      "DICA 4: Louvou a Jeová ao encontrar o menino Jesus.",
      "DICA 5: Reconheceu o meio de salvação de Jeová ao ver o menino Jesus. — Lucas 2:30.",
    ],
  },
  {
    id: "ana_profetisa",
    answer: "Ana",
    hints: [
      "DICA 1: Servia a Deus regularmente no templo.",
      "DICA 2: Era viúva e já tinha idade avançada.",
      "DICA 3: Falava sobre a libertação que Deus providenciaria.",
      "DICA 4: Reconheceu o significado do nascimento de Jesus.",
      "DICA 5: Louvou a Jeová ao reconhecer o significado do nascimento de Jesus. — Lucas 2:38.",
    ],
  },
  {
    id: "sergio_paulo",
    answer: "Sérgio Paulo",
    hints: [
      "DICA 1: Exercia autoridade em uma ilha do Mediterrâneo.",
      "DICA 2: Desejava ouvir a palavra de Jeová.",
      "DICA 3: Presenciou um acontecimento impressionante envolvendo um opositor.",
      "DICA 4: Tornou-se crente após ouvir Barnabé e Paulo.",
      "DICA 5: Ficou impressionado com o ensino de Jeová e se tornou crente. — Atos 13:12.",
    ],
  },
  {
    id: "crispo",
    answer: "Crispo",
    hints: [
      "DICA 1: Ocupava uma posição de destaque em uma sinagoga.",
      "DICA 2: Ouviu a mensagem cristã e aceitou a verdade.",
      "DICA 3: Sua decisão influenciou outras pessoas.",
      "DICA 4: Tornou-se discípulo em Corinto.",
      "DICA 5: Aceitou a mensagem cristã e influenciou outros em sua casa. — Atos 18:8.",
    ],
  },
  {
    id: "sostenes",
    answer: "Sóstenes",
    hints: [
      "DICA 1: Seu nome aparece ligado à congregação de Corinto.",
      "DICA 2: Viveu acontecimentos marcantes relacionados à oposição religiosa.",
      "DICA 3: Mais tarde é mencionado ao lado de Paulo.",
      "DICA 4: Foi chamado de irmão na fé.",
      "DICA 5: Foi mencionado como irmão na fé ligado à congregação de Corinto. — 1 Coríntios 1:1.",
    ],
  },
  {
    id: "tiquico",
    answer: "Tíquico",
    hints: [
      "DICA 1: Era conhecido por sua fidelidade no serviço cristão.",
      "DICA 2: Recebeu responsabilidades importantes de um apóstolo.",
      "DICA 3: Levou informações e encorajamento às congregações.",
      "DICA 4: Foi colaborador de Paulo.",
      "DICA 5: Foi um colaborador fiel usado para levar encorajamento às congregações. — Colossenses 4:7.",
    ],
  },
  {
    id: "epafras",
    answer: "Epafras",
    hints: [
      "DICA 1: Era muito preocupado com o bem espiritual dos irmãos.",
      "DICA 2: Serviu em uma congregação importante da Ásia Menor.",
      "DICA 3: Foi elogiado por suas orações fervorosas.",
      "DICA 4: Trabalhou ao lado de Paulo.",
      "DICA 5: Esforçava-se em oração pelo bem espiritual dos irmãos. — Colossenses 4:12.",
    ],
  },
  {
    id: "aristarco",
    answer: "Aristarco",
    hints: [
      "DICA 1: Acompanhou um apóstolo em viagens difíceis.",
      "DICA 2: Enfrentou perigos por causa de sua fé.",
      "DICA 3: É mencionado como companheiro de prisão.",
      "DICA 4: Foi colaborador de Paulo.",
      "DICA 5: Permaneceu leal a Paulo em viagens e dificuldades. — Colossenses 4:10.",
    ],
  },
  {
    id: "demas",
    answer: "Demas",
    hints: [
      "DICA 1: Inicialmente trabalhou junto com servos fiéis de Deus.",
      "DICA 2: Seu nome aparece em cartas inspiradas.",
      "DICA 3: Mais tarde tomou uma decisão triste.",
      "DICA 4: Abandonou Paulo por apego a interesses deste mundo.",
      "DICA 5: Abandonou Paulo por amar o presente sistema. — 2 Timóteo 4:10.",
    ],
  },
  {
    id: "galio",
    answer: "Gálio",
    hints: [
      "DICA 1: Exercia autoridade governamental em uma província romana.",
      "DICA 2: Precisou julgar uma acusação envolvendo um apóstolo.",
      "DICA 3: Considerou que a questão não era um crime civil.",
      "DICA 4: Recusou-se a condenar Paulo.",
      "DICA 5: Recusou-se a condenar Paulo por acusações religiosas. — Atos 18:17.",
    ],
  },
  {
    id: "agabo",
    answer: "Ágabo",
    hints: [
      "DICA 1: Recebeu mensagens inspiradas de Deus.",
      "DICA 2: Fez previsões sobre acontecimentos futuros.",
      "DICA 3: Alertou sobre uma grande fome.",
      "DICA 4: Foi profeta cristão do primeiro século.",
      "DICA 5: Predisse acontecimentos futuros por meio do espírito. — Atos 11:28.",
    ],
  },
  {
    id: "jasom",
    answer: "Jasom",
    hints: [
      "DICA 1: Demonstrou hospitalidade aos servos de Jeová.",
      "DICA 2: Sofreu dificuldades por ajudar missionários cristãos.",
      "DICA 3: Foi envolvido em uma agitação provocada por opositores.",
      "DICA 4: Ajudou Paulo em Tessalônica.",
      "DICA 5: Ajudou irmãos cristãos mesmo enfrentando oposição. — Atos 17:6.",
    ],
  },
  {
    id: "nicodemos",
    answer: "Nicodemos",
    hints: [
      "DICA 1: Era membro de um importante grupo religioso judaico.",
      "DICA 2: Procurou Jesus em uma ocasião pouco comum para fazer perguntas.",
      "DICA 3: Inicialmente demonstrou cautela ao expressar sua fé.",
      "DICA 4: Participou do sepultamento de Jesus.",
      "DICA 5: Procurou Jesus para aprender e depois demonstrou respeito por ele. — João 3:3.",
    ],
  },
  {
    id: "jose_arimateia",
    answer: "José de Arimateia",
    hints: [
      "DICA 1: Era respeitado entre os judeus de sua época.",
      "DICA 2: Aguardava o Reino de Deus.",
      "DICA 3: Demonstrou coragem após a morte de Jesus.",
      "DICA 4: Cedeu seu túmulo para o corpo de Jesus.",
      "DICA 5: Demonstrou coragem ao cuidar do corpo de Jesus. — Marcos 15:43.",
    ],
  },
  {
    id: "maria_madalena",
    answer: "Maria Madalena",
    hints: [
      "DICA 1: Foi uma das mulheres que apoiavam o ministério de Jesus.",
      "DICA 2: Permaneceu fiel em momentos difíceis.",
      "DICA 3: Esteve presente perto do local da execução de Jesus.",
      "DICA 4: Foi uma das primeiras pessoas a vê-lo após sua ressurreição.",
      "DICA 5: Foi anunciar aos discípulos que tinha visto o Senhor ressuscitado. — João 20:18.",
    ],
  },
  {
    id: "simeao",
    answer: "Simeão",
    hints: [
      "DICA 1: Era conhecido por sua justiça e devoção.",
      "DICA 2: Recebeu uma promessa relacionada ao Messias.",
      "DICA 3: Reconheceu uma criança especial ao vê-la no templo.",
      "DICA 4: Louvou a Jeová ao encontrar o menino Jesus.",
      "DICA 5: Reconheceu o meio de salvação de Jeová ao ver o menino Jesus. — Lucas 2:30.",
    ],
  },
  {
    id: "ana_profetisa",
    answer: "Ana",
    hints: [
      "DICA 1: Servia a Deus regularmente no templo.",
      "DICA 2: Era viúva e já tinha idade avançada.",
      "DICA 3: Falava sobre a libertação que Deus providenciaria.",
      "DICA 4: Reconheceu o significado do nascimento de Jesus.",
      "DICA 5: Louvou a Jeová ao reconhecer o significado do nascimento de Jesus. — Lucas 2:38.",
    ],
  },
  {
    id: "sergio_paulo",
    answer: "Sérgio Paulo",
    hints: [
      "DICA 1: Exercia autoridade em uma ilha do Mediterrâneo.",
      "DICA 2: Desejava ouvir a palavra de Jeová.",
      "DICA 3: Presenciou um acontecimento impressionante envolvendo um opositor.",
      "DICA 4: Tornou-se crente após ouvir Barnabé e Paulo.",
      "DICA 5: Ficou impressionado com o ensino de Jeová e se tornou crente. — Atos 13:12.",
    ],
  },
  {
    id: "crispo",
    answer: "Crispo",
    hints: [
      "DICA 1: Ocupava uma posição de destaque em uma sinagoga.",
      "DICA 2: Ouviu a mensagem cristã e aceitou a verdade.",
      "DICA 3: Sua decisão influenciou outras pessoas.",
      "DICA 4: Tornou-se discípulo em Corinto.",
      "DICA 5: Aceitou a mensagem cristã e influenciou outros em sua casa. — Atos 18:8.",
    ],
  },
  {
    id: "sostenes",
    answer: "Sóstenes",
    hints: [
      "DICA 1: Seu nome aparece ligado à congregação de Corinto.",
      "DICA 2: Viveu acontecimentos marcantes relacionados à oposição religiosa.",
      "DICA 3: Mais tarde é mencionado ao lado de Paulo.",
      "DICA 4: Foi chamado de irmão na fé.",
      "DICA 5: Foi mencionado como irmão na fé ligado à congregação de Corinto. — 1 Coríntios 1:1.",
    ],
  },
  {
    id: "tiquico",
    answer: "Tíquico",
    hints: [
      "DICA 1: Era conhecido por sua fidelidade no serviço cristão.",
      "DICA 2: Recebeu responsabilidades importantes de um apóstolo.",
      "DICA 3: Levou informações e encorajamento às congregações.",
      "DICA 4: Foi colaborador de Paulo.",
      "DICA 5: Foi um colaborador fiel usado para levar encorajamento às congregações. — Colossenses 4:7.",
    ],
  },
  {
    id: "epafras",
    answer: "Epafras",
    hints: [
      "DICA 1: Era muito preocupado com o bem espiritual dos irmãos.",
      "DICA 2: Serviu em uma congregação importante da Ásia Menor.",
      "DICA 3: Foi elogiado por suas orações fervorosas.",
      "DICA 4: Trabalhou ao lado de Paulo.",
      "DICA 5: Esforçava-se em oração pelo bem espiritual dos irmãos. — Colossenses 4:12.",
    ],
  },
  {
    id: "aristarco",
    answer: "Aristarco",
    hints: [
      "DICA 1: Acompanhou um apóstolo em viagens difíceis.",
      "DICA 2: Enfrentou perigos por causa de sua fé.",
      "DICA 3: É mencionado como companheiro de prisão.",
      "DICA 4: Foi colaborador de Paulo.",
      "DICA 5: Permaneceu leal a Paulo em viagens e dificuldades. — Colossenses 4:10.",
    ],
  },
  {
    id: "demas",
    answer: "Demas",
    hints: [
      "DICA 1: Inicialmente trabalhou junto com servos fiéis de Deus.",
      "DICA 2: Seu nome aparece em cartas inspiradas.",
      "DICA 3: Mais tarde tomou uma decisão triste.",
      "DICA 4: Abandonou Paulo por apego a interesses deste mundo.",
      "DICA 5: Abandonou Paulo por amar o presente sistema. — 2 Timóteo 4:10.",
    ],
  },
  {
    id: "galio",
    answer: "Gálio",
    hints: [
      "DICA 1: Exercia autoridade governamental em uma província romana.",
      "DICA 2: Precisou julgar uma acusação envolvendo um apóstolo.",
      "DICA 3: Considerou que a questão não era um crime civil.",
      "DICA 4: Recusou-se a condenar Paulo.",
      "DICA 5: Recusou-se a condenar Paulo por acusações religiosas. — Atos 18:17.",
    ],
  },
  {
    id: "agabo",
    answer: "Ágabo",
    hints: [
      "DICA 1: Recebeu mensagens inspiradas de Deus.",
      "DICA 2: Fez previsões sobre acontecimentos futuros.",
      "DICA 3: Alertou sobre uma grande fome.",
      "DICA 4: Foi profeta cristão do primeiro século.",
      "DICA 5: Predisse acontecimentos futuros por meio do espírito. — Atos 11:28.",
    ],
  },
  {
    id: "jasom",
    answer: "Jasom",
    hints: [
      "DICA 1: Demonstrou hospitalidade aos servos de Jeová.",
      "DICA 2: Sofreu dificuldades por ajudar missionários cristãos.",
      "DICA 3: Foi envolvido em uma agitação provocada por opositores.",
      "DICA 4: Ajudou Paulo em Tessalônica.",
      "DICA 5: Ajudou irmãos cristãos mesmo enfrentando oposição. — Atos 17:6.",
    ],
  },
  {
    id: "zaqueu",
    answer: "Zaqueu",
    hints: [
      "DICA 1: Tinha uma profissão que não era bem vista por muitos judeus.",
      "DICA 2: Desejava muito ver Jesus, mas enfrentava uma dificuldade física.",
      "DICA 3: Encontrou uma solução criativa para observar a passagem de uma multidão.",
      "DICA 4: Subiu numa árvore para ver Jesus.",
      "DICA 5: Fez esforço para ver Jesus e mudou sua conduta. — Lucas 19:5.",
    ],
  },
  {
    id: "nicodemos",
    answer: "Nicodemos",
    hints: [
      "DICA 1: Era membro de um importante grupo religioso judaico.",
      "DICA 2: Procurou Jesus durante a noite para conversar.",
      "DICA 3: Ouviu um dos ensinamentos mais conhecidos sobre nascer de novo.",
      "DICA 4: Demonstrou respeito por Jesus apesar da pressão dos líderes.",
      "DICA 5: Procurou Jesus para aprender e depois demonstrou respeito por ele. — João 3:3.",
    ],
  },
  {
    id: "jose_arimateia",
    answer: "José de Arimateia",
    hints: [
      "DICA 1: Era um homem respeitado entre os judeus.",
      "DICA 2: Tornou-se discípulo de Jesus, mas de forma discreta por algum tempo.",
      "DICA 3: Tomou uma atitude corajosa após a morte de Jesus.",
      "DICA 4: Cedeu seu próprio túmulo para o corpo de Jesus.",
      "DICA 5: Demonstrou coragem ao cuidar do corpo de Jesus. — Mateus 27:59, 60.",
    ],
  },
  {
    id: "maria_madalena",
    answer: "Maria Madalena",
    hints: [
      "DICA 1: Acompanhava Jesus e o apoiava fielmente.",
      "DICA 2: Esteve presente em momentos muito importantes de seu ministério.",
      "DICA 3: Foi uma das primeiras pessoas a vê-lo após sua ressurreição.",
      "DICA 4: Era uma discípula dedicada de Jesus.",
      "DICA 5: Foi anunciar aos discípulos que tinha visto o Senhor ressuscitado. — João 20:18.",
    ],
  },
  {
    id: "bartimeu",
    answer: "Bartimeu",
    hints: [
      "DICA 1: Morava perto de uma cidade importante visitada por Jesus.",
      "DICA 2: Não deixou que a opinião da multidão o impedisse de pedir ajuda.",
      "DICA 3: Chamou Jesus repetidamente em voz alta.",
      "DICA 4: Recuperou a visão por meio de um milagre.",
      "DICA 5: Chamou por Jesus com fé e recuperou a visão. — Marcos 10:47.",
    ],
  },
  {
    id: "jairo",
    answer: "Jairo",
    hints: [
      "DICA 1: Tinha uma posição de responsabilidade entre os judeus.",
      "DICA 2: Procurou ajuda quando enfrentou uma situação desesperadora.",
      "DICA 3: Demonstrou fé mesmo diante de notícias muito tristes.",
      "DICA 4: Sua filha foi ressuscitada por Jesus.",
      "DICA 5: Continuou exercendo fé mesmo diante de uma notícia dolorosa. — Marcos 5:36.",
    ],
  },
  {
    id: "pilatos",
    answer: "Pilatos",
    hints: [
      "DICA 1: Ocupava uma importante posição de autoridade romana.",
      "DICA 2: Examinou Jesus antes de sua execução.",
      "DICA 3: Declarou não encontrar culpa suficiente para condená-lo.",
      "DICA 4: Autorizou a execução de Jesus sob pressão da multidão.",
      "DICA 5: Declarou não encontrar culpa em Jesus, mas cedeu à pressão. — João 18:38.",
    ],
  },
  {
    id: "barrabas",
    answer: "Barrabás",
    hints: [
      "DICA 1: Estava preso quando ocorreu um julgamento muito conhecido.",
      "DICA 2: O povo teve de escolher entre ele e outra pessoa.",
      "DICA 3: Foi libertado em vez de Jesus.",
      "DICA 4: Era um criminoso.",
      "DICA 5: Foi libertado em vez de Jesus durante um julgamento conhecido. — João 18:40.",
    ],
  },
  {
    id: "gabriel",
    answer: "Gabriel",
    hints: [
      "DICA 1: Foi enviado por Deus para transmitir mensagens importantes.",
      "DICA 2: Apareceu a servos fiéis em momentos decisivos.",
      "DICA 3: Anunciou acontecimentos relacionados ao nascimento de duas pessoas importantes.",
      "DICA 4: É um anjo mencionado pelo nome na Bíblia.",
      "DICA 5: Transmitiu mensagens importantes enviadas por Jeová. — Lucas 1:19.",
    ],
  },
  {
    id: "miguel",
    answer: "Miguel",
    hints: [
      "DICA 1: Seu nome significa 'Quem é semelhante a Deus?'.",
      "DICA 2: É o líder dos anjos fiéis de Jeová.",
      "DICA 3: Travou guerra contra Satanás e seus anjos no céu.",
      "DICA 4: É chamado de arcanjo nas Escrituras.",
      "DICA 5: É apresentado nas Escrituras como arcanjo e líder dos anjos fiéis. — Judas 9; Revelação 12:7.",
    ],
  },
  {
    id: "satanas",
    answer: "Satanás",
    hints: [
      "DICA 1: Já ocupou uma posição limpa entre as criaturas espirituais.",
      "DICA 2: Escolheu agir contra a soberania de Jeová.",
      "DICA 3: Influenciou os primeiros humanos a desobedecer.",
      "DICA 4: Tentou desviar Jesus de sua adoração a Jeová.",
      "DICA 5: É chamado de governante deste sistema de coisas. — João 12.",
    ],
  },
  {
    id: "abadom",
    answer: "Abadom",
    hints: [
      "DICA 1: Seu nome aparece em uma visão profética.",
      "DICA 2: Também é conhecido por outro nome em um idioma diferente.",
      "DICA 3: Está ligado a um exército simbólico.",
      "DICA 4: Seu nome tem relação com destruição.",
      "DICA 5: É mencionado em Revelação.",
    ],
  },
  {
    id: "cora",
    answer: "Corá",
    hints: [
      "DICA 1: Recebeu privilégios especiais entre os israelitas.",
      "DICA 2: Permitiu que a ambição influenciasse suas decisões.",
      "DICA 3: Convenceu outros a apoiar sua causa.",
      "DICA 4: Contestou a autoridade estabelecida por Jeová.",
      "DICA 5: Liderou uma rebelião durante a peregrinação no deserto. — Números 16.",
    ],
  },
  {
    id: "data",
    answer: "Datã",
    hints: [
      "DICA 1: Viveu durante a época de Moisés.",
      "DICA 2: Pertencia à tribo de Rúben.",
      "DICA 3: Demonstrou desrespeito à liderança estabelecida por Jeová.",
      "DICA 4: Uniu-se a uma rebelião conhecida.",
      "DICA 5: Seu nome está ligado aos acontecimentos de Números 16.",
    ],
  },
  {
    id: "abirao",
    answer: "Abirão",
    hints: [
      "DICA 1: Era contemporâneo de Moisés.",
      "DICA 2: Pertencia à mesma tribo que Datã.",
      "DICA 3: Escolheu apoiar homens rebeldes.",
      "DICA 4: Contestou a liderança estabelecida por Jeová.",
      "DICA 5: Participou dos acontecimentos registrados em Números 16.",
    ],
  },
  {
    id: "ismael",
    answer: "Ismael",
    hints: [
      "DICA 1: Seu nascimento ocorreu antes do cumprimento de uma promessa especial.",
      "DICA 2: Era filho de uma serva egípcia.",
      "DICA 3: Cresceu em uma região desértica.",
      "DICA 4: Era filho de Abraão.",
      "DICA 5: Tornou-se ancestral de muitos povos. — Gênesis 21.",
    ],
  },
  {
    id: "agar",
    answer: "Agar",
    hints: [
      "DICA 1: Servia em uma família que adorava Jeová.",
      "DICA 2: Passou por momentos difíceis no deserto.",
      "DICA 3: Recebeu ajuda quando parecia não haver esperança.",
      "DICA 4: Foi mãe de Ismael.",
      "DICA 5: Jeová demonstrou cuidado por ela em circunstâncias difíceis. — Gênesis 21.",
    ],
  },
  {
    id: "labao",
    answer: "Labão",
    hints: [
      "DICA 1: Morava longe da Terra Prometida.",
      "DICA 2: Era irmão de Rebeca.",
      "DICA 3: Costumava agir visando seus próprios interesses.",
      "DICA 4: Foi sogro de Jacó.",
      "DICA 5: Sua história está ligada aos anos de serviço prestados por Jacó. — Gênesis 29.",
    ],
  },
  {
    id: "potifar",
    answer: "Potifar",
    hints: [
      "DICA 1: Servia a uma potência mundial da antiguidade.",
      "DICA 2: Comprou um jovem hebreu como escravo.",
      "DICA 3: Confiou grandes responsabilidades a esse servo.",
      "DICA 4: Era oficial de Faraó.",
      "DICA 5: Sua história está ligada aos primeiros anos de José no Egito. — Gênesis 39.",
    ],
  },
  {
    id: "farao",
    answer: "Faraó",
    hints: [
      "DICA 1: Governava uma das maiores potências da antiguidade.",
      "DICA 2: Presenciou acontecimentos extraordinários.",
      "DICA 3: Recusou repetidas vezes obedecer a Jeová.",
      "DICA 4: Enfrentou as Dez Pragas.",
      "DICA 5: Perseguiu os israelitas após sua saída do Egito. — Êxodo 14.",
    ],
  },
  {
    id: "balaque",
    answer: "Balaque",
    hints: [
      "DICA 1: Temia o crescimento do povo de Israel.",
      "DICA 2: Procurou ajuda espiritual fora da adoração verdadeira.",
      "DICA 3: Prometeu recompensas valiosas.",
      "DICA 4: Era rei de Moabe.",
      "DICA 5: Tentou fazer com que Israel fosse amaldiçoado. — Números 22.",
    ],
  },
  {
    id: "balaao",
    answer: "Balaão",
    hints: [
      "DICA 1: Era conhecido por suas declarações e previsões.",
      "DICA 2: Recebeu instruções claras de Jeová.",
      "DICA 3: Demonstrou amor ao ganho material.",
      "DICA 4: Teve uma conversa incomum durante uma viagem.",
      "DICA 5: Ficou conhecido pelo episódio envolvendo uma jumenta. — Números 22.",
    ],
  },
  {
    id: "jabim",
    answer: "Jabim",
    hints: [
      "DICA 1: Governava uma cidade importante de Canaã.",
      "DICA 2: Oprimia Israel por meio de forte poder militar.",
      "DICA 3: Tinha um comandante que usava muitos carros de guerra.",
      "DICA 4: Seu domínio trouxe sofrimento ao povo de Jeová.",
      "DICA 5: Foi rei de Canaã nos dias de Débora e Baraque. — Juízes 4.",
    ],
  },
  {
    id: "sisera",
    answer: "Sísera",
    hints: [
      "DICA 1: Servia a um rei cananeu.",
      "DICA 2: Confiava em sua força militar e em muitos carros de guerra.",
      "DICA 3: Enfrentou Israel numa batalha em que Jeová agiu pelo seu povo.",
      "DICA 4: Fugiu da batalha e procurou abrigo numa tenda.",
      "DICA 5: Foi derrotado após a vitória de Israel nos dias de Débora. — Juízes 4.",
    ],
  },
  {
    id: "eglom",
    answer: "Eglom",
    hints: [
      "DICA 1: Era rei de uma nação vizinha de Israel.",
      "DICA 2: Dominou Israel por muitos anos.",
      "DICA 3: Recebia tributo do povo oprimido.",
      "DICA 4: Foi confrontado por um juiz escolhido por Jeová.",
      "DICA 5: Sua história está ligada à coragem de Eúde. — Juízes 3.",
    ],
  },
  {
    id: "golias",
    answer: "Golias",
    hints: [
      "DICA 1: Pertencia a um povo inimigo de Israel.",
      "DICA 2: Tinha tamanho e força impressionantes.",
      "DICA 3: Desafiou o exército de Israel por muitos dias.",
      "DICA 4: Subestimou um jovem pastor que confiava em Jeová.",
      "DICA 5: Foi derrotado por Davi. — 1 Samuel 17.",
    ],
  },
  {
    id: "dalila",
    answer: "Dalila",
    hints: [
      "DICA 1: Recebeu ofertas valiosas de governantes filisteus.",
      "DICA 2: Demonstrou interesse por um segredo especial.",
      "DICA 3: Insistiu repetidamente até conseguir respostas.",
      "DICA 4: Esteve ligada à queda de um juiz de Israel.",
      "DICA 5: Descobriu a origem da força de Sansão. — Juízes 16.",
    ],
  },
  {
    id: "aquis",
    answer: "Aquis",
    hints: [
      "DICA 1: Era governante de uma cidade filisteia.",
      "DICA 2: Teve contato com Davi em um período de perigo.",
      "DICA 3: Recebeu Davi quando ele fugia de Saul.",
      "DICA 4: Permitiu que Davi morasse em território filisteu.",
      "DICA 5: Foi rei de Gate nos dias de Davi. — 1 Samuel 21.",
    ],
  },
  {
    id: "doegue",
    answer: "Doegue",
    hints: [
      "DICA 1: Era estrangeiro e servia junto aos homens de Saul.",
      "DICA 2: Presenciou uma situação envolvendo Davi e sacerdotes.",
      "DICA 3: Levou informações que causaram grande tragédia.",
      "DICA 4: Participou de uma ação violenta contra servos de Jeová.",
      "DICA 5: Sua história está ligada à morte dos sacerdotes de Nobe. — 1 Samuel 22.",
    ],
  },
  {
    id: "nabal",
    answer: "Nabal",
    hints: [
      "DICA 1: Era muito rico, mas não demonstrava bom senso.",
      "DICA 2: Recebeu um pedido justo de homens que haviam protegido seus bens.",
      "DICA 3: Respondeu de modo grosseiro e provocador.",
      "DICA 4: Sua esposa agiu com sabedoria para evitar derramamento de sangue.",
      "DICA 5: Sua história mostra o contraste entre insensatez e discernimento. — 1 Samuel 25.",
    ],
  },
  {
    id: "absalao",
    answer: "Absalão",
    hints: [
      "DICA 1: Era membro da família real de Israel.",
      "DICA 2: Chamava atenção por sua aparência.",
      "DICA 3: Conquistou a simpatia de muitas pessoas.",
      "DICA 4: Tentou tomar o trono de seu próprio pai.",
      "DICA 5: Liderou uma rebelião contra Davi. — 2 Samuel 15.",
    ],
  },
  {
    id: "joabe",
    answer: "Joabe",
    hints: [
      "DICA 1: Foi um importante comandante militar.",
      "DICA 2: Participou de muitas batalhas em favor de Israel.",
      "DICA 3: Era sobrinho de Davi.",
      "DICA 4: Nem sempre seguiu as orientações que recebia.",
      "DICA 5: Serviu como chefe do exército de Davi. — 2 Samuel.",
    ],
  },
  {
    id: "urias",
    answer: "Urias",
    hints: [
      "DICA 1: Era um guerreiro estrangeiro ligado ao exército de Israel.",
      "DICA 2: Demonstrou lealdade quando outros buscavam conforto.",
      "DICA 3: Sua fidelidade contrastou com a conduta errada de um rei.",
      "DICA 4: Foi colocado numa situação perigosa por ordem injusta.",
      "DICA 5: Sua história está ligada ao pecado de Davi com Bate-Seba. — 2 Samuel 11.",
    ],
  },
  {
    id: "amnom",
    answer: "Amnom",
    hints: [
      "DICA 1: Era membro da família real de Israel.",
      "DICA 2: Permitiu que um desejo errado crescesse em seu coração.",
      "DICA 3: Seguiu um conselho perverso de alguém próximo.",
      "DICA 4: Cometeu uma grave maldade contra sua própria irmã.",
      "DICA 5: Sua história mostra as tristes consequências de desejos errados. — 2 Samuel 13.",
    ],
  },
  {
    id: "adonias",
    answer: "Adonias",
    hints: [
      "DICA 1: Era filho de um rei de Israel.",
      "DICA 2: Desejou uma posição que Jeová não havia designado para ele.",
      "DICA 3: Reuniu apoio para tentar alcançar seus próprios objetivos.",
      "DICA 4: Tentou se declarar rei antes da decisão correta ser confirmada.",
      "DICA 5: Sua ambição entrou em conflito com a escolha de Jeová para o trono. — 1 Reis 1.",
    ],
  },
  {
    id: "atalia",
    answer: "Atalia",
    hints: [
      "DICA 1: Pertencia a uma família marcada pela má influência espiritual.",
      "DICA 2: Procurou manter poder por meio de ações cruéis.",
      "DICA 3: Quase eliminou a linhagem real de Judá.",
      "DICA 4: Governou de modo contrário à adoração verdadeira.",
      "DICA 5: Sua história está ligada à preservação do menino Jeoás. — 2 Reis 11.",
    ],
  },
  {
    id: "manasses",
    answer: "Manassés",
    hints: [
      "DICA 1: Começou a governar ainda muito jovem.",
      "DICA 2: Por muito tempo praticou coisas detestáveis aos olhos de Jeová.",
      "DICA 3: Levou Judá a se afastar da adoração verdadeira.",
      "DICA 4: Mais tarde se humilhou e buscou o favor de Jeová.",
      "DICA 5: Sua vida mostra que o arrependimento sincero pode mudar uma história. — 2 Crônicas 33.",
    ],
  },
  {
    id: "uzias",
    answer: "Uzias",
    hints: [
      "DICA 1: Tornou-se rei ainda jovem.",
      "DICA 2: Enquanto buscou a Jeová, teve prosperidade.",
      "DICA 3: Ficou conhecido por obras, organização e força militar.",
      "DICA 4: Mais tarde o orgulho o levou a agir de modo impróprio.",
      "DICA 5: Foi disciplinado por tentar exercer uma função que não lhe pertencia. — 2 Crônicas 26.",
    ],
  },
  {
    id: "senaqueribe",
    answer: "Senaqueribe",
    hints: [
      "DICA 1: Governava uma das maiores potências mundiais de sua época.",
      "DICA 2: Conquistou diversas cidades e nações.",
      "DICA 3: Acreditava que ninguém poderia resistir ao seu poder.",
      "DICA 4: Ameaçou Jerusalém durante o reinado de Ezequias.",
      "DICA 5: Desafiou a confiança do povo de Jeová. — 2 Reis 18.",
    ],
  },
  {
    id: "rabsaque",
    answer: "Rabsaqué",
    hints: [
      "DICA 1: Servia a um poderoso rei estrangeiro.",
      "DICA 2: Foi enviado para transmitir uma mensagem intimidadora.",
      "DICA 3: Tentou enfraquecer a confiança dos israelitas.",
      "DICA 4: Fez discursos públicos diante dos muros de Jerusalém.",
      "DICA 5: Procurou convencer o povo a não confiar em Jeová. — 2 Reis 18.",
    ],
  },
  {
    id: "tiglate_pileser",
    answer: "Tigláte-Pileser",
    hints: [
      "DICA 1: Foi rei de uma grande potência militar.",
      "DICA 2: Expandiu seu império por meio de conquistas.",
      "DICA 3: Teve contato com reis de Israel e Judá.",
      "DICA 4: Recebeu tributos de governantes israelitas.",
      "DICA 5: É mencionado em relatos relacionados ao domínio assírio. — 2 Reis 15.",
    ],
  },
  {
    id: "salmaneser",
    answer: "Salmaneser",
    hints: [
      "DICA 1: Governou o Império Assírio.",
      "DICA 2: Continuou campanhas iniciadas por reis anteriores.",
      "DICA 3: Cercou uma importante cidade israelita.",
      "DICA 4: Seu nome está ligado ao fim do reino de Israel.",
      "DICA 5: Participou dos acontecimentos relacionados à queda de Samaria. — 2 Reis 17.",
    ],
  },
  {
    id: "esar_hadom",
    answer: "Esar-Hadom",
    hints: [
      "DICA 1: Pertenceu à linhagem de reis assírios.",
      "DICA 2: Assumiu o poder após a morte de seu pai.",
      "DICA 3: Governou uma vasta região.",
      "DICA 4: É citado em registros relacionados ao povo de Deus.",
      "DICA 5: Foi sucessor de Senaqueribe. — 2 Reis 19.",
    ],
  },
  {
    id: "nabonido",
    answer: "Nabonido",
    hints: [
      "DICA 1: Governou a Babilônia em seus últimos anos de poder.",
      "DICA 2: Passava longos períodos longe da capital.",
      "DICA 3: Seu reinado ocorreu pouco antes da queda do império.",
      "DICA 4: Era pai de um governante mencionado nas Escrituras.",
      "DICA 5: Viveu nos últimos dias da Babilônia como potência mundial. — Daniel 5.",
    ],
  },
  {
    id: "arioque",
    answer: "Arioque",
    hints: [
      "DICA 1: Servia ao governo de uma potência mundial antiga.",
      "DICA 2: Recebeu uma missão envolvendo homens sábios.",
      "DICA 3: Teve contato direto com Daniel.",
      "DICA 4: Ocupava uma posição de autoridade.",
      "DICA 5: Participou dos acontecimentos ligados ao sonho de Nabucodonosor. — Daniel 2.",
    ],
  },
  {
    id: "assuero",
    answer: "Assuero",
    hints: [
      "DICA 1: Governava um vasto império.",
      "DICA 2: Realizou grandes banquetes.",
      "DICA 3: Precisou escolher uma nova rainha.",
      "DICA 4: Seu reinado foi marcado por acontecimentos que afetaram os judeus.",
      "DICA 5: Governava quando Ester se tornou rainha.",
    ],
  },
  {
    id: "hama",
    answer: "Hamã",
    hints: [
      "DICA 1: Ocupava uma posição elevada no governo.",
      "DICA 2: Esperava receber honra de todos ao seu redor.",
      "DICA 3: Ficou furioso por causa da atitude de um judeu.",
      "DICA 4: Planejou eliminar o povo de Deus.",
      "DICA 5: Tornou-se inimigo de Mordecai.",
    ],
  },
  {
    id: "vasti",
    answer: "Vasti",
    hints: [
      "DICA 1: Ocupava uma posição de destaque em um império poderoso.",
      "DICA 2: Foi convidada para comparecer diante de convidados importantes.",
      "DICA 3: Tomou uma decisão que gerou grande repercussão.",
      "DICA 4: Era rainha antes de Ester.",
      "DICA 5: Sua posição foi dada a outra mulher. — Ester 1.",
    ],
  },
  {
    id: "dario",
    answer: "Dario",
    hints: [
      "DICA 1: Governou após a queda de uma potência mundial.",
      "DICA 2: Organizou seu reino com diversos administradores.",
      "DICA 3: Foi influenciado por homens invejosos.",
      "DICA 4: Assinou uma lei que afetou um servo fiel de Jeová.",
      "DICA 5: Viveu os acontecimentos relacionados à cova dos leões. — Daniel 6.",
    ],
  },
  {
    id: "ciro",
    answer: "Ciro",
    hints: [
      "DICA 1: Foi um governante estrangeiro mencionado em profecias.",
      "DICA 2: Recebeu destaque séculos antes de nascer.",
      "DICA 3: Conquistou uma grande potência mundial.",
      "DICA 4: Permitiu que os judeus retornassem à sua terra.",
      "DICA 5: Foi usado por Jeová para cumprir profecias. — Esdras 1.",
    ],
  },
  {
    id: "artaxerxes",
    answer: "Artaxerxes",
    hints: [
      "DICA 1: Governou uma potência mundial ligada aos judeus no período pós-exílio.",
      "DICA 2: Recebeu pedidos relacionados à cidade de Jerusalém.",
      "DICA 3: Suas decisões favoreceram obras importantes para o povo de Deus.",
      "DICA 4: Teve contato com servos de Jeová que viviam sob domínio persa.",
      "DICA 5: Sua autorização ajudou Neemias a reconstruir os muros de Jerusalém. — Neemias 2.",
    ],
  },
  {
    id: "herodes_antipas",
    answer: "Herodes Antipas",
    hints: [
      "DICA 1: Era governante na época do ministério de Jesus.",
      "DICA 2: Gostava de ouvir um certo pregador.",
      "DICA 3: Tomou uma decisão influenciado por outras pessoas.",
      "DICA 4: Ordenou a morte de João Batista.",
      "DICA 5: Também teve contato com Jesus antes de sua execução. — Lucas 23.",
    ],
  },
  {
    id: "anas",
    answer: "Anás",
    hints: [
      "DICA 1: Pertencia a uma influente família sacerdotal.",
      "DICA 2: Mantinha forte influência religiosa.",
      "DICA 3: Teve participação nos acontecimentos envolvendo Jesus.",
      "DICA 4: Estava ligado ao sumo sacerdócio judaico.",
      "DICA 5: Foi uma das autoridades religiosas que interrogaram Jesus. — João 18.",
    ],
  },
  {
    id: "naama",
    answer: "Naamã",
    hints: [
      "DICA 1: Ocupava uma posição importante em um exército estrangeiro.",
      "DICA 2: Era respeitado por suas conquistas militares.",
      "DICA 3: Sofria de uma doença que ninguém conseguia curar.",
      "DICA 4: Recebeu uma orientação simples de um profeta de Jeová.",
      "DICA 5: Foi curado após demonstrar obediência. — 2 Reis 5.",
    ],
  },
  {
    id: "drusila",
    answer: "Drusila",
    hints: [
      "DICA 1: Pertencia a uma família governante conhecida nos dias dos apóstolos.",
      "DICA 2: Estava ligada a uma autoridade romana.",
      "DICA 3: Ouviu Paulo falar sobre assuntos sérios da fé cristã.",
      "DICA 4: Esteve presente quando Paulo falou diante de Félix.",
      "DICA 5: Sua história aparece no relato em que Paulo dá testemunho a um governador. — Atos 24.",
    ],
  },
  {
    id: "berenice",
    answer: "Berenice",
    hints: [
      "DICA 1: Pertencia a uma família real ligada ao domínio romano.",
      "DICA 2: Aparece em um relato envolvendo autoridades importantes.",
      "DICA 3: Esteve presente quando Paulo fez sua defesa.",
      "DICA 4: Acompanhou Agripa em uma audiência marcante.",
      "DICA 5: Ouviu Paulo falar sobre sua fé diante de governantes. — Atos 25.",
    ],
  },
  {
    id: "ona",
    answer: "Onã",
    hints: [
      "DICA 1: Pertencia à família de Judá.",
      "DICA 2: Recebeu uma responsabilidade familiar importante.",
      "DICA 3: Agiu de forma egoísta e desrespeitosa.",
      "DICA 4: Sua conduta foi desaprovada por Jeová.",
      "DICA 5: Sua história está ligada à família de Judá e Tamar. — Gênesis 38.",
    ],
  },
  {
    id: "zera",
    answer: "Zera",
    hints: [
      "DICA 1: Seu nascimento ocorreu em circunstâncias incomuns.",
      "DICA 2: Era descendente de Judá.",
      "DICA 3: Tinha ligação com a família de Tamar.",
      "DICA 4: Foi irmão gêmeo de Perez.",
      "DICA 5: Sua história aparece no relato da família de Judá. — Gênesis 38.",
    ],
  },
  {
    id: "perez",
    answer: "Perez",
    hints: [
      "DICA 1: Seu nascimento envolveu uma situação incomum.",
      "DICA 2: Era descendente de Judá.",
      "DICA 3: Tornou-se parte de uma linhagem importante.",
      "DICA 4: Foi irmão gêmeo de Zera.",
      "DICA 5: Seu nome aparece na linhagem que leva ao Messias. — Mateus 1.",
    ],
  },
  {
    id: "simao_cireneu",
    answer: "Simão Cireneu",
    hints: [
      "DICA 1: Veio de uma região fora da Judeia.",
      "DICA 2: Estava em Jerusalém em um dia muito marcante.",
      "DICA 3: Foi abordado por soldados romanos.",
      "DICA 4: Recebeu uma tarefa inesperada.",
      "DICA 5: Ajudou a carregar a estaca de tortura de Jesus. — Lucas 23.",
    ],
  },
];

let state = getInitialState();
let currentRotation = 0;
let spinning = false;
let drag = { active: false, lastX: 0, velocity: 0 };

const $ = (id) => document.getElementById(id);

const setupScreen = $("setupScreen");
const gameScreen = $("gameScreen");
const resumeBox = $("resumeBox");
const participantInput = $("participantInput");
const participantsSetupList = $("participantsSetupList");
const setupMessage = $("setupMessage");
const rankingList = $("rankingList");
const targetLabel = $("targetLabel");
const lostTreasureLabel = $("lostTreasureLabel");
const currentRoundLabel = $("currentRoundLabel");
const gameMessage = $("gameMessage");
const questionPanel = $("questionPanel");
const wheel = $("wheel");
const wheelLabels = $("wheelLabels");
const winnerOverlay = $("winnerOverlay");
const winnerText = $("winnerText");
const winnerName = $("winnerName");
const newGameTopBtn = $("newGameTopBtn");

function getInitialState() {
  return {
    screen: "setup",
    target: 500,
    participants: [],
    currentQuestion: null,
    currentSegment: null,
    revealedHints: 0,
    usedQuestionIds: [],
    lastQuestionId: null,
    lastRevealedAnswer: null,
    answerVisibleAfterRound: false,
    lostTreasure: 0,
    roundStatus: "idle",
    transferWinnerId: null,
    message: "",
    winner: null,
  };
}

function uid() {
  if (window.crypto && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "p-" + Math.random().toString(36).slice(2) + Date.now();
}

function saveGame() {
  if (state.screen === "game" || state.participants.length > 0) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

function loadGame() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return false;

  try {
    const parsed = JSON.parse(saved);
    state = normalizeLoadedState(parsed);
    spinning = false;
    drag = { active: false, lastX: 0, velocity: 0 };
    winnerOverlay.classList.add("hidden");
    renderAll();
    return true;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return false;
  }
}

function normalizeLoadedState(savedState) {
  return {
    ...getInitialState(),
    ...savedState,
    participants: Array.isArray(savedState.participants)
      ? savedState.participants
      : [],
    usedQuestionIds: Array.isArray(savedState.usedQuestionIds)
      ? savedState.usedQuestionIds
      : [],
    roundStatus: savedState.winner
      ? "finished"
      : savedState.roundStatus || "idle",
  };
}

function clearSave() {
  localStorage.removeItem(STORAGE_KEY);
}

function showMessage(text) {
  state.message = text || "";
  setupMessage.textContent = state.message;
  gameMessage.textContent = state.message || "Gire a roleta para começar.";
}

function renderAll() {
  renderScreens();
  renderTargetCards();
  renderSetupParticipants();
  renderWheel();
  renderRanking();
  renderRoundInfo();
  renderQuestionPanel();
  saveGame();
}

function renderScreens() {
  setupScreen.classList.toggle("hidden", state.screen !== "setup");
  gameScreen.classList.toggle("hidden", state.screen !== "game");
  newGameTopBtn.classList.toggle("hidden", state.screen !== "game");
  targetLabel.textContent = `Meta ${state.target}`;
}

function renderTargetCards() {
  document.querySelectorAll(".target-card").forEach((btn) => {
    btn.classList.toggle(
      "selected",
      Number(btn.dataset.target) === state.target,
    );
  });
}

function renderSetupParticipants() {
  participantsSetupList.innerHTML = "";

  state.participants.forEach((participant, index) => {
    const item = document.createElement("div");
    item.className = "setup-person";
    item.innerHTML = `
      <strong>${index + 1}. ${escapeHtml(participant.name)}</strong>
      <button class="remove-btn" type="button">remover</button>
    `;

    item.querySelector("button").addEventListener("click", () => {
      state.participants = state.participants.filter(
        (p) => p.id !== participant.id,
      );
      renderAll();
    });

    participantsSetupList.appendChild(item);
  });
}

function renderWheel() {
  const items = WHEELS[state.target];
  const segmentAngle = 360 / items.length;

  const colorStops = items.map((item, index) => {
    const start = index * segmentAngle;
    const end = start + segmentAngle;
    const color = getSegmentColor(item, index);
    return `${color} ${start}deg ${end}deg`;
  });

  wheel.style.background = `conic-gradient(${colorStops.join(", ")})`;
  wheel.style.transform = `rotate(${currentRotation}deg)`;

  wheelLabels.innerHTML = "";

  const wheelSize = wheel.clientWidth || 620;
  const radius = Math.max(0, wheelSize * 0.33);
  
items.forEach((item, index) => {
  const label = document.createElement("div");
  label.className = "wheel-label";

//----------------------------TAMANHO DA FONTE DA ROLETA-----------------------------------------
  if (item.type === "points") {
    label.classList.add("wheel-number");
  } else {
    label.classList.add("wheel-text");
    label.style.fontSize = "18px";
    label.style.width = "150px";
    label.style.marginLeft = "-75px";
  }

  const angle = index * segmentAngle + segmentAngle / 2;
  label.style.transform = `rotate(${angle}deg) translateY(-${radius}px) rotate(90deg)`;
  label.textContent = item.label;
  wheelLabels.appendChild(label);
});
}

function getSegmentColor(item, index) {
  if (item.type === "transfer") return "#eda32d";
  if (item.type === "recover") return "#18b6b0";

  const highValues = state.target === 500 ? [125, 150] : [175, 200];
  if (highValues.includes(item.value)) return "#eeca53";

  return index % 2 === 0 ? "#095c72" : "#68b1b5";
}

function renderRanking() {
  const sorted = getRanking();
  rankingList.innerHTML = "";

  sorted.forEach((participant, index) => {
    const percent = Math.min(
      100,
      Math.round((participant.score / state.target) * 100),
    );
    const glow =
      percent >= 76
        ? "glow-3"
        : percent >= 51
          ? "glow-2"
          : percent >= 26
            ? "glow-1"
            : "";
    const card = document.createElement("div");
    card.className = `player-card ${index === 0 ? "leader" : ""} ${glow}`;
    card.dataset.id = participant.id;

    card.innerHTML = `
      <div class="player-head">
        <div class="player-main">
          <span class="player-position">${index + 1}</span>
          <span class="player-name">${escapeHtml(participant.name)}</span>
        </div>
        <span>${index === 0 ? "👑" : "💎"}</span>
      </div>
      <div class="player-score">💎 ${participant.score} / ${state.target}</div>
      <div class="progress">
        <div class="progress-fill" style="width:${percent}%"></div>
      </div>
    `;

    rankingList.appendChild(card);
  });
}

function renderRoundInfo() {
  lostTreasureLabel.textContent = `💎 ${state.lostTreasure}`;

  if (!state.currentSegment) {
    currentRoundLabel.textContent = "—";
  } else if (state.currentSegment.type === "transfer") {
    currentRoundLabel.textContent = "Transferir Tesouro";
  } else if (state.currentSegment.type === "recover") {
    currentRoundLabel.textContent = `${state.currentSegment.value || 0} joias`;
  } else {
    currentRoundLabel.textContent = `${state.currentSegment.value} joias`;
  }

  gameMessage.textContent = state.message || "Gire a roleta para começar.";
}

function renderQuestionPanel() {
  if (!state.currentQuestion) {
    questionPanel.className = "question-panel idle";

    if (state.lastRevealedAnswer) {
      questionPanel.innerHTML = `
        <div>
          <p>Rodada encerrada.</p>

          ${
            state.answerVisibleAfterRound
              ? `<div class="hint-card">
                  <small>Personagem revelado</small>
<strong>${escapeHtml(state.lastRevealedAnswer)}</strong>                 </div>`
              : `<button id="revealAnswerBtn" class="secondary-btn full" type="button">
                   Revelar personagem
                 </button>`
          }
        </div>
      `;

      const revealBtn = $("revealAnswerBtn");
      if (revealBtn) {
        revealBtn.addEventListener("click", revealAnswer);
      }

      return;
    }

    questionPanel.innerHTML =
      "<p>Empurre a roleta ou clique em GIRAR para iniciar uma rodada.</p>";
    return;
  }

  questionPanel.className = "question-panel";

  const currentValueText = getCurrentRoundText();

  const hints = state.currentQuestion.hints
    .slice(0, state.revealedHints)
    .map(
      (hint, index) => `
      <div class="hint-card">
        <small>Dica ${index + 1}</small>
        <strong>${escapeHtml(hint)}</strong>
      </div>
    `,
    )
    .join("");

  const revealedAnswerCard =
    state.answerVisibleAfterRound && state.lastRevealedAnswer
      ? `
      <div class="hint-card">
        <small>Personagem revelado</small>
        <strong class="revealed-character-name">${escapeHtml(state.lastRevealedAnswer)}</strong>
      </div>
    `
      : "";

  const answerButtons = state.participants
    .map(
      (participant) => `
    <button class="answer-btn" type="button" data-award="${participant.id}">
      ${escapeHtml(participant.name)}
    </button>
  `,
    )
    .join("");

  const transferChoices =
    state.roundStatus === "transfer" ? renderTransferChoices() : "";

  questionPanel.innerHTML = `
    <div class="round-side-value">
      <small>Valor da rodada</small>
      <strong>${escapeHtml(currentValueText)}</strong>
    </div>

    <div>
      <small class="muted">Personagem bíblico</small>
      <h2>Dicas da rodada</h2>
    </div>

    <div class="hints-list">
      ${hints}
      ${revealedAnswerCard}
    </div>

    <div class="actions-grid">
      <button id="nextHintBtn" class="secondary-btn full" type="button" ${state.revealedHints >= 5 ? "disabled" : ""}>Próxima dica</button>
      <button id="revealAnswerBtn" class="secondary-btn full" type="button">Revelar personagem</button>
      <button id="nobodyBtn" class="secondary-btn full" type="button">Ninguém acertou</button>
      <button id="repeatedInsideBtn" class="secondary-btn full" type="button">🔄 Pergunta repetida</button>
    </div>

    ${
      state.roundStatus !== "transfer"
        ? `
      <div class="field-block">
        <label>Quem acertou?</label>
        <div class="answer-grid">${answerButtons}</div>
      </div>
    `
        : transferChoices
    }
  `;

  $("nextHintBtn").addEventListener("click", revealNextHint);
  $("revealAnswerBtn").addEventListener("click", revealAnswer);
  $("nobodyBtn").addEventListener("click", nobodyGotIt);
  $("repeatedInsideBtn").addEventListener("click", repeatedQuestion);

  questionPanel.querySelectorAll("[data-award]").forEach((btn) => {
    btn.addEventListener("click", () => awardTo(btn.dataset.award));
  });

  questionPanel.querySelectorAll("[data-transfer-from]").forEach((btn) => {
    btn.addEventListener("click", () => transferFrom(btn.dataset.transferFrom));
  });
}

function renderTransferChoices() {
  const receiver = state.participants.find(
    (p) => p.id === state.transferWinnerId,
  );
  const targets = state.participants
    .filter((p) => p.id !== state.transferWinnerId)
    .map(
      (participant) => `
      <button class="answer-btn" type="button" data-transfer-from="${participant.id}">
        ${escapeHtml(participant.name)} — ${participant.score} joias
      </button>
    `,
    )
    .join("");

  return `
    <div class="transfer-box">
      <h3>✨ Transferir Tesouro</h3>
      <p class="muted">${receiver ? escapeHtml(receiver.name) : "Participante"} acertou. Escolha de quem serão transferidas até 100 joias.</p>
      <div class="answer-grid">${targets}</div>
    </div>
  `;
}

function getCurrentRoundText() {
  if (!state.currentSegment) return "—";
  if (state.currentSegment.type === "transfer") return "Transferir Tesouro";
  if (state.currentSegment.type === "recover")
    return `Recuperar ${state.currentSegment.value || 0} joias`;
  return `${state.currentSegment.value} joias`;
}

function addParticipant() {
  const name = participantInput.value.trim();

  if (!name) {
    showMessage("Digite o nome do participante.");
    return;
  }

  const exists = state.participants.some(
    (p) => p.name.toLowerCase() === name.toLowerCase(),
  );
  if (exists) {
    showMessage("Esse participante já foi adicionado.");
    return;
  }

  state.participants.push({ id: uid(), name, score: 0 });
  participantInput.value = "";
  showMessage("");
  renderAll();
}

function startGame() {
  if (state.participants.length < 2) {
    showMessage("Adicione pelo menos 2 participantes.");
    return;
  }

  state.screen = "game";
  state.currentQuestion = null;
  state.currentSegment = null;
  state.revealedHints = 0;
  state.roundStatus = "idle";
  state.transferWinnerId = null;
  state.lastRevealedAnswer = null;
  state.answerVisibleAfterRound = false;
  state.winner = null;
  state.message = "Gire a roleta para começar.";
  winnerOverlay.classList.add("hidden");
  renderAll();

  setTimeout(renderWheel, 50);
}

function spinWheel(force = 1) {
  if (spinning) return;
  if (
    state.roundStatus === "question" ||
    state.roundStatus === "transfer" ||
    state.roundStatus === "finished"
  )
    return;

  spinning = true;

  const items = WHEELS[state.target];
  const selectedIndex = Math.floor(Math.random() * items.length);
  const selectedSegment = items[selectedIndex];

  const segmentAngle = 360 / items.length;
  const centerAngle = selectedIndex * segmentAngle + segmentAngle / 2;

  /*
    A roleta é desenhada com conic-gradient.
    No conic-gradient, o 0 grau fica no topo.
    O ponteiro também está no topo.
    Então o centro do espaço sorteado precisa parar exatamente no topo.
  */
  const normalizedRotation = ((currentRotation % 360) + 360) % 360;
  const correction = -((normalizedRotation + centerAngle) % 360);

  const spins =
    6 + Math.floor(Math.random() * 3) + Math.min(Math.floor(force), 3);
  const finalRotation = currentRotation + spins * 360 + correction;

  currentRotation = finalRotation;
  wheel.style.transition = "transform 3.8s cubic-bezier(.12,.78,.08,1)";
  wheel.style.transform = `rotate(${currentRotation}deg)`;
  state.message = "A roleta está girando...";
  renderRoundInfo();

  setTimeout(() => {
    spinning = false;
    handleSegment(selectedSegment);
  }, 3900);
}

function handleSegment(segment) {
  state.lastRevealedAnswer = null;
  state.answerVisibleAfterRound = false;

  if (segment.type === "recover") {
    if (state.lostTreasure < 25) {
      state.currentSegment = null;
      state.roundStatus = "idle";
      state.message =
        "Ainda não há joias suficientes no Tesouro Perdido. Gire novamente.";
      renderAll();
      return;
    }

    const recoverValue = Math.min(100, state.lostTreasure);
    state.currentSegment = {
      ...segment,
      value: recoverValue,
      label: `Recuperar ${recoverValue}`,
    };
    state.currentQuestion = pickQuestion();
    state.revealedHints = 1;
    state.roundStatus = "question";
    state.message = `Rodada especial: quem acertar recupera ${recoverValue} joias do Tesouro Perdido.`;
    renderAll();
    return;
  }

  state.currentSegment = segment;
  state.currentQuestion = pickQuestion();
  state.revealedHints = 1;
  state.roundStatus = "question";
  state.transferWinnerId = null;
  state.message =
    segment.type === "transfer"
      ? "Rodada especial: Transferir Tesouro."
      : `Rodada valendo ${segment.value} joias.`;
  renderAll();
}

function pickQuestion() {
  let available = QUESTION_BANK.filter((q) => {
    return (
      !state.usedQuestionIds.includes(q.id) && q.id !== state.lastQuestionId
    );
  });

  if (available.length === 0) {
    available = QUESTION_BANK.filter((q) => q.id !== state.lastQuestionId);
  }

  if (available.length === 0) {
    available = [...QUESTION_BANK];
  }

  return available[Math.floor(Math.random() * available.length)];
}

function revealNextHint() {
  if (!state.currentQuestion) return;
  state.revealedHints = Math.min(5, state.revealedHints + 1);
  state.message = `Dica ${state.revealedHints} revelada.`;
  renderAll();
}

function revealAnswer() {
  if (state.currentQuestion) {
    state.lastRevealedAnswer = state.currentQuestion.answer;
    state.answerVisibleAfterRound = true;
    state.message = `Resposta: ${state.currentQuestion.answer}`;
    renderAll();
    return;
  }

  if (state.lastRevealedAnswer) {
    state.answerVisibleAfterRound = true;
    state.message = `Resposta: ${state.lastRevealedAnswer}`;
    renderAll();
    return;
  }
}

function repeatedQuestion() {
  if (!state.currentSegment) return;

  const oldId = state.currentQuestion ? state.currentQuestion.id : null;
  let available = QUESTION_BANK.filter((q) => {
    return (
      q.id !== oldId &&
      q.id !== state.lastQuestionId &&
      !state.usedQuestionIds.includes(q.id)
    );
  });

  if (available.length === 0) {
    available = QUESTION_BANK.filter((q) => q.id !== oldId);
  }

  if (available.length === 0) {
    available = [...QUESTION_BANK];
  }

  state.currentQuestion =
    available[Math.floor(Math.random() * available.length)];
  state.revealedHints = 1;
  state.lastRevealedAnswer = null;
  state.answerVisibleAfterRound = false;
  state.message = "Pergunta trocada. O valor da rodada foi mantido.";
  renderAll();
}

function awardTo(participantId) {
  if (!state.currentQuestion || !state.currentSegment) return;

  const participant = state.participants.find((p) => p.id === participantId);
  if (!participant) {
    state.message = "Participante não encontrado. Tente novamente.";
    renderAll();
    return;
  }

  if (state.currentSegment.type === "transfer") {
    state.transferWinnerId = participantId;
    state.roundStatus = "transfer";
    state.message = `Escolha um participante para Transferir Tesouro para ${participant.name}.`;
    renderAll();
    return;
  }

  const value = Number(state.currentSegment.value || 0);
  participant.score += value;

  if (state.currentSegment.type === "recover") {
    state.lostTreasure = Math.max(0, state.lostTreasure - value);
  }

  const participantName = participant.name;
  finishQuestion();
  state.message = `${participantName} recebeu ${value} joias.`;
  animateGemFly();
  checkWinner();
  renderAll();
}

function transferFrom(targetId) {
  const receiver = state.participants.find(
    (p) => p.id === state.transferWinnerId,
  );
  const target = state.participants.find((p) => p.id === targetId);

  if (!receiver || !target) {
    state.message = "Não foi possível transferir. Tente novamente.";
    state.roundStatus = "question";
    state.transferWinnerId = null;
    renderAll();
    return;
  }

  const amount = Math.min(100, Math.max(0, target.score));
  target.score = Math.max(0, target.score - amount);
  receiver.score += amount;

  const receiverName = receiver.name;
  const targetName = target.name;

  finishQuestion();
  state.transferWinnerId = null;
  state.roundStatus = "idle";
  state.message =
    amount > 0
      ? `${amount} joias foram transferidas de ${targetName} para ${receiverName}.`
      : `${targetName} não tinha joias para transferir.`;

  animateGemFly();
  checkWinner();
  renderAll();
}

function nobodyGotIt() {
  if (!state.currentSegment) return;

  let added = 0;

  if (state.currentQuestion) {
    state.lastRevealedAnswer = state.currentQuestion.answer;
    state.answerVisibleAfterRound = false;
  }

  if (state.currentSegment.type === "points") {
    added = Number(state.currentSegment.value || 0);
    state.lostTreasure += added;
  }

  finishQuestion();
  state.message =
    added > 0
      ? `${added} joias foram para o Tesouro Perdido. Você ainda pode revelar o personagem.`
      : "Rodada encerrada. Você ainda pode revelar o personagem.";

  renderAll();
}

function finishQuestion() {
  if (state.currentQuestion) {
    if (!state.usedQuestionIds.includes(state.currentQuestion.id)) {
      state.usedQuestionIds.push(state.currentQuestion.id);
    }
    state.lastQuestionId = state.currentQuestion.id;
  }

  state.currentQuestion = null;
  state.currentSegment = null;
  state.revealedHints = 0;
  state.transferWinnerId = null;
  state.roundStatus = "idle";
}

function checkWinner() {
  const winner = state.participants.find((p) => p.score >= state.target);
  if (!winner) return;

  state.winner = winner;
  state.roundStatus = "finished";
  winnerName.textContent = winner.name;
  winnerText.textContent = `Você completou o baú de tesouros com ${winner.score} joias!`;
  winnerOverlay.classList.remove("hidden");
  createConfetti();
}

function getRanking() {
  return [...state.participants].sort((a, b) => b.score - a.score);
}

function newGame() {
  state = getInitialState();
  currentRotation = 0;
  spinning = false;
  drag = { active: false, lastX: 0, velocity: 0 };

  clearSave();
  winnerOverlay.classList.add("hidden");
  resumeBox.classList.add("hidden");
  participantInput.value = "";
  setupMessage.textContent = "";
  gameMessage.textContent = "Gire a roleta para começar.";

  renderAll();
}

function animateGemFly() {
  const center = wheel.getBoundingClientRect();
  const target = rankingList.getBoundingClientRect();

  for (let i = 0; i < 14; i++) {
    const gem = document.createElement("span");
    gem.className = "gem-fly";
    gem.textContent = "💎";
    gem.style.left = center.left + center.width / 2 + "px";
    gem.style.top = center.top + center.height / 2 + "px";
    gem.style.setProperty(
      "--tx",
      `${target.left - center.left + Math.random() * 80}px`,
    );
    gem.style.setProperty(
      "--ty",
      `${target.top - center.top + Math.random() * 220}px`,
    );
    document.body.appendChild(gem);
    setTimeout(() => gem.remove(), 900);
  }
}

function createConfetti() {
  const confettiBox = document.querySelector(".confetti");
  confettiBox.innerHTML = "";

  const colors = ["#f0cb74", "#5eead4", "#ffffff", "#2563eb", "#ffd76a"];

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement("span");
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = 1.8 + Math.random() * 2.2 + "s";
    piece.style.animationDelay = Math.random() * 0.6 + "s";
    confettiBox.appendChild(piece);
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

document.querySelectorAll(".target-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.target = Number(btn.dataset.target);
    renderAll();
  });
});

$("addParticipantBtn").addEventListener("click", addParticipant);

participantInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addParticipant();
});

$("startGameBtn").addEventListener("click", startGame);

$("spinBtn").addEventListener("click", (event) => {
  event.stopPropagation();
  spinWheel(1);
});

newGameTopBtn.addEventListener("click", newGame);
$("winnerNewGameBtn").addEventListener("click", newGame);

$("resumeBtn").addEventListener("click", () => {
  loadGame();
  resumeBox.classList.add("hidden");
});

$("discardSaveBtn").addEventListener("click", newGame);

wheel.addEventListener("pointerdown", (event) => {
  if (event.target.id === "spinBtn") return;
  if (spinning || state.roundStatus !== "idle") return;

  drag.active = true;
  drag.lastX = event.clientX;
  drag.velocity = 0;
  wheel.style.transition = "none";
  wheel.setPointerCapture?.(event.pointerId);
});

wheel.addEventListener("pointermove", (event) => {
  if (!drag.active) return;

  const dx = event.clientX - drag.lastX;
  drag.velocity = dx;
  drag.lastX = event.clientX;
  currentRotation += dx * 0.9;
  wheel.style.transform = `rotate(${currentRotation}deg)`;
});

wheel.addEventListener("pointerup", () => {
  if (!drag.active) return;

  drag.active = false;
  const force = Math.max(1, Math.abs(drag.velocity) / 18);
  spinWheel(force);
});

window.addEventListener("resize", () => {
  renderWheel();
});

window.addEventListener("load", () => {
  if (localStorage.getItem(STORAGE_KEY)) {
    resumeBox.classList.remove("hidden");
  }

  renderAll();
});
