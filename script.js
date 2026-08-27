const STORAGE_KEY = "roleta-biblica-tesouros-v2";
const USED_CHARACTERS_KEY = "roleta-biblica-personagens-usados";
const SOUND_PREF_KEY = "roleta-biblica-som";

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

/* ==========================================================================
   SISTEMA DE SOM (Web Audio API)
   Sons gerados por código, sem precisar de nenhum arquivo de áudio externo.
   Isso evita problemas de hospedagem/CORS e mantém o jogo funcionando
   mesmo offline, direto do index.html.
   ========================================================================== */
const SoundSystem = (() => {
  let ctx = null;
  let enabled = true;

  try {
    const saved = localStorage.getItem(SOUND_PREF_KEY);
    if (saved !== null) enabled = saved === "1";
  } catch {
    // localStorage indisponível: mantém o som ligado por padrão nesta sessão.
  }

  function getContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone({ freq = 440, duration = 0.12, type = "sine", gain = 0.18, delay = 0, glideTo = null }) {
    if (!enabled) return;
    const audioCtx = getContext();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
    if (glideTo) {
      osc.frequency.exponentialRampToValueAtTime(
        glideTo,
        audioCtx.currentTime + delay + duration,
      );
    }

    gainNode.gain.setValueAtTime(0, audioCtx.currentTime + delay);
    gainNode.gain.linearRampToValueAtTime(gain, audioCtx.currentTime + delay + 0.008);
    gainNode.gain.exponentialRampToValueAtTime(
      0.0001,
      audioCtx.currentTime + delay + duration,
    );

    osc.connect(gainNode).connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + duration + 0.02);
  }

  function tick(delay = 0, pitch = 1200) {
    if (!enabled) return;
    const audioCtx = getContext();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(pitch, audioCtx.currentTime + delay);

    gainNode.gain.setValueAtTime(0, audioCtx.currentTime + delay);
    gainNode.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + delay + 0.003);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + delay + 0.045);

    osc.connect(gainNode).connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + 0.05);
  }

  return {
    isEnabled: () => enabled,

    toggle() {
      enabled = !enabled;
      try {
        localStorage.setItem(SOUND_PREF_KEY, enabled ? "1" : "0");
      } catch {
        // Preferência de som não pôde ser salva; continua valendo só nesta sessão.
      }
      return enabled;
    },

    // Roleta girando: "tec-tec-tec" que desacelera, imitando o ponteiro
    // passando pelas fatias, terminando bem no instante em que a roleta para.
    playSpin(totalDurationMs) {
      if (!enabled) return;
      const totalSeconds = totalDurationMs / 1000;
      const totalTicks = 26;
      let elapsed = 0;

      for (let i = 0; i < totalTicks; i++) {
        // Progressão que começa rápida e desacelera até o fim (easing quadrático).
        const progress = i / (totalTicks - 1);
        const eased = 1 - Math.pow(1 - progress, 2.2);
        const timeAt = eased * totalSeconds;
        tick(timeAt, 900 + Math.random() * 200);
      }
    },

    playHint() {
      tone({ freq: 520, duration: 0.1, type: "triangle", gain: 0.14 });
      tone({ freq: 780, duration: 0.14, type: "triangle", gain: 0.12, delay: 0.06 });
    },

    playReveal() {
      tone({ freq: 440, duration: 0.16, type: "sine", gain: 0.16 });
      tone({ freq: 660, duration: 0.18, type: "sine", gain: 0.15, delay: 0.09 });
      tone({ freq: 880, duration: 0.24, type: "sine", gain: 0.14, delay: 0.18 });
    },

    playCorrect() {
      tone({ freq: 523, duration: 0.12, type: "triangle", gain: 0.16 });
      tone({ freq: 659, duration: 0.12, type: "triangle", gain: 0.16, delay: 0.09 });
      tone({ freq: 784, duration: 0.28, type: "triangle", gain: 0.18, delay: 0.18 });
    },

    playTransfer() {
      tone({ freq: 700, duration: 0.22, type: "sawtooth", gain: 0.1, glideTo: 420 });
    },

    playNothing() {
      tone({ freq: 300, duration: 0.22, type: "sine", gain: 0.13, glideTo: 180 });
    },

    playClick() {
      tone({ freq: 620, duration: 0.06, type: "square", gain: 0.08 });
    },

    playWin() {
      [523, 659, 784, 1046].forEach((freq, i) => {
        tone({ freq, duration: 0.3, type: "triangle", gain: 0.17, delay: i * 0.12 });
      });
    },
  };
})();

const QUESTION_BANK = [
  {
    id: "adao",
    answer: "Adão",
    hints: [
      "DICA 1: Ninguém existia antes dele.",
      "DICA 2: Deu nome a cada animal, um por um.",
      "DICA 3: Dormiu, e uma parte do seu corpo virou outra pessoa.",
      "DICA 4: Comeu de uma árvore proibida depois de ouvir a esposa.",
      "DICA 5: Foi o primeiro homem, feito do pó da terra. — Gênesis 2:7.",
    ],
  },
  {
    id: "eva",
    answer: "Eva",
    hints: [
      "DICA 1: Não teve pai nem mãe.",
      "DICA 2: Uma serpente falou com ela e mudou tudo.",
      "DICA 3: Achou o fruto bonito antes de prová-lo.",
      "DICA 4: Deu o fruto proibido ao marido.",
      "DICA 5: Foi a primeira mãe de toda a humanidade. — Gênesis 3:20.",
    ],
  },
  {
    id: "abel",
    answer: "Abel",
    hints: [
      "DICA 1: Cuidava de ovelhas.",
      "DICA 2: A oferta dele agradou a Deus; a do irmão, não.",
      "DICA 3: O irmão ficou com muita raiva por isso.",
      "DICA 4: Foi morto pelo próprio irmão.",
      "DICA 5: Foi morto por Caim, por inveja. — Gênesis 4:8.",
    ],
  },
  {
    id: "caim",
    answer: "Caim",
    hints: [
      "DICA 1: Trabalhava plantando na terra.",
      "DICA 2: Ficou com muita raiva quando sua oferta não foi aceita.",
      "DICA 3: Deus o avisou para controlar a raiva, mas ele não ouviu.",
      "DICA 4: Chamou o irmão para ir ao campo com ele.",
      "DICA 5: Matou o próprio irmão, Abel, por inveja. — Gênesis 4:8.",
    ],
  },
  {
    id: "enoque",
    answer: "Enoque",
    hints: [
      "DICA 1: Um dia, ele simplesmente sumiu da Terra.",
      "DICA 2: Não morreu como as outras pessoas.",
      "DICA 3: Era bisavô do homem que construiria uma arca.",
      "DICA 4: Falou abertamente contra a maldade ao seu redor.",
      "DICA 5: Foi levado por Jeová antes de completar mil anos. — Gênesis 5:24.",
    ],
  },
  {
    id: "noe",
    answer: "Noé",
    hints: [
      "DICA 1: Construiu algo enorme que ninguém achava necessário.",
      "DICA 2: Quase ninguém acreditou no que ele falava.",
      "DICA 3: Colocou animais dentro de uma grande construção de madeira.",
      "DICA 4: Ficou dentro dela por mais de um ano.",
      "DICA 5: Sobreviveu ao Dilúvio com apenas mais sete pessoas. — Gênesis 7:13.",
    ],
  },
  {
    id: "sem",
    answer: "Sem",
    hints: [
      "DICA 1: Viu o mundo inteiro ser destruído pela água.",
      "DICA 2: Era um dos três filhos de um homem fiel.",
      "DICA 3: Cobriu a nudez do pai sem olhar para ele.",
      "DICA 4: Dele viria, séculos depois, o povo hebreu.",
      "DICA 5: Era filho de Noé e sobreviveu ao Dilúvio. — Gênesis 5:32.",
    ],
  },
  {
    id: "abraao",
    answer: "Abraão",
    hints: [
      "DICA 1: Deixou sua cidade e sua família para morar em tendas.",
      "DICA 2: Deus prometeu que ele teria filhos como as estrelas do céu.",
      "DICA 3: Amarrou o próprio filho num altar, pronto para sacrificá-lo.",
      "DICA 4: Um anjo teve que gritar seu nome duas vezes para pará-lo.",
      "DICA 5: É chamado de exemplo de fé para todos. — Romanos 4:11, 12.",
    ],
  },
  {
    id: "sara",
    answer: "Sara",
    hints: [
      "DICA 1: Riu escondida ao ouvir uma notícia difícil de acreditar.",
      "DICA 2: Antes tinha outro nome, que Deus depois mudou.",
      "DICA 3: Sugeriu que o marido tivesse um filho com a serva dela.",
      "DICA 4: Teve um filho com 90 anos de idade.",
      "DICA 5: Era esposa de Abraão e mãe de Isaque. — Gênesis 21:2, 3.",
    ],
  },
  {
    id: "agar",
    answer: "Agar",
    hints: [
      "DICA 1: Fugiu para o deserto duas vezes na vida.",
      "DICA 2: Era escrava numa casa que não escolheu.",
      "DICA 3: Um anjo a encontrou perto de uma fonte de água.",
      "DICA 4: Viu o próprio filho quase morrer de sede.",
      "DICA 5: Foi mãe de Ismael, filho de Abraão. — Gênesis 16:15.",
    ],
  },
  {
    id: "ismael",
    answer: "Ismael",
    hints: [
      "DICA 1: Foi expulso de casa ainda jovem, junto com a mãe.",
      "DICA 2: Sua mãe era escrava egípcia.",
      "DICA 3: Quase morreu de sede no deserto.",
      "DICA 4: Um anjo prometeu que ele sobreviveria e cresceria forte.",
      "DICA 5: Tornou-se pai de doze príncipes árabes. — Gênesis 25:16.",
    ],
  },
  {
    id: "lo",
    answer: "Ló",
    hints: [
      "DICA 1: Escolheu morar numa terra verde e fértil.",
      "DICA 2: Recebeu em casa dois visitantes que eram, na verdade, anjos.",
      "DICA 3: Sua esposa olhou para trás, contra o que foi mandado.",
      "DICA 4: Precisou ser puxado para fora de casa às pressas.",
      "DICA 5: Escapou da destruição de Sodoma com as filhas. — Gênesis 19:16, 26.",
    ],
  },
  {
    id: "isaque",
    answer: "Isaque",
    hints: [
      "DICA 1: Seus pais já eram bem idosos quando ele nasceu.",
      "DICA 2: Carregou a lenha para o próprio sacrifício, sem saber disso.",
      "DICA 3: Casou-se com uma mulher que nunca tinha visto antes.",
      "DICA 4: Gostava mais de um filho do que do outro por causa da caça.",
      "DICA 5: Nasceu quando Abraão, seu pai, já tinha 100 anos. — Gênesis 21:5.",
    ],
  },
  {
    id: "rebeca",
    answer: "Rebeca",
    hints: [
      "DICA 1: Deu água a um estranho e a dez camelos sedentos.",
      "DICA 2: Aceitou casar sem nunca ter visto o rosto do noivo.",
      "DICA 3: Sentia dois bebês brigando dentro da própria barriga.",
      "DICA 4: Ajudou um filho a enganar o pai para receber a bênção do irmão.",
      "DICA 5: Era esposa de Isaque e mãe de Jacó e Esaú. — Gênesis 25:26, 28.",
    ],
  },
  {
    id: "jaco",
    answer: "Jacó",
    hints: [
      "DICA 1: Nasceu segurando o calcanhar do irmão gêmeo.",
      "DICA 2: Trocou uma tigela de comida por um direito valioso do irmão.",
      "DICA 3: Lutou a noite inteira com alguém que não era humano.",
      "DICA 4: Ao amanhecer, saiu mancando, mas com um novo nome.",
      "DICA 5: Tornou-se pai das doze tribos de Israel. — Gênesis 32:28; 35:23-26.",
    ],
  },
  {
    id: "esau",
    answer: "Esaú",
    hints: [
      "DICA 1: Nasceu primeiro, mas isso não durou muito tempo.",
      "DICA 2: Chegou faminto do campo e cheirou uma sopa quente.",
      "DICA 3: Trocou algo muito valioso por essa sopa.",
      "DICA 4: Chorou alto ao descobrir que perdeu a bênção do pai.",
      "DICA 5: Vendeu seu direito de primogenitura ao irmão Jacó. — Gênesis 25:33, 34.",
    ],
  },
  {
    id: "labao",
    answer: "Labão",
    hints: [
      "DICA 1: Trocou uma filha por outra na noite do casamento.",
      "DICA 2: Fez o genro trabalhar anos a mais do que o combinado.",
      "DICA 3: Perseguiu a própria família quando ela foi embora sem avisar.",
      "DICA 4: Vivia numa terra distante de Canaã.",
      "DICA 5: Era pai de Raquel e Lia, sogro de Jacó. — Gênesis 29:23-25.",
    ],
  },
  {
    id: "raquel",
    answer: "Raquel",
    hints: [
      "DICA 1: Um homem trabalhou catorze anos só para se casar com ela.",
      "DICA 2: Tinha inveja da irmã, que conseguia ter filhos e ela não.",
      "DICA 3: Escondeu estátuas do pai sentando em cima delas.",
      "DICA 4: Morreu logo depois de dar à luz seu segundo filho.",
      "DICA 5: Era a esposa mais amada de Jacó e mãe de José e Benjamim. — Gênesis 35:18, 19.",
    ],
  },
  {
    id: "lia",
    answer: "Lia",
    hints: [
      "DICA 1: Foi entregue ao noivo no lugar de outra pessoa, à noite.",
      "DICA 2: Sabia que o marido amava mais a irmã dela.",
      "DICA 3: Deu a cada filho um nome que mostrava seus sentimentos.",
      "DICA 4: Era irmã mais velha de Raquel.",
      "DICA 5: Foi mãe de seis dos doze filhos de Jacó. — Gênesis 29:35.",
    ],
  },
  {
    id: "jose",
    answer: "José",
    hints: [
      "DICA 1: Ganhou um presente do pai que deixou os irmãos com inveja.",
      "DICA 2: Foi jogado numa cova e depois vendido como escravo.",
      "DICA 3: Explicou o sonho de um copeiro, um padeiro e do próprio rei.",
      "DICA 4: Foi preso injustamente, mesmo tendo agido de forma correta.",
      "DICA 5: Tornou-se governador do Egito, abaixo só de Faraó. — Gênesis 41:41.",
    ],
  },
  {
    id: "benjamim",
    answer: "Benjamim",
    hints: [
      "DICA 1: A mãe morreu logo depois de ele nascer.",
      "DICA 2: Era o filho mais novo do pai.",
      "DICA 3: Um copo de prata foi escondido, sem ele saber, na sua bagagem.",
      "DICA 4: Um irmão poderoso no Egito sentia muita falta dele.",
      "DICA 5: Era o irmão mais novo de José. — Gênesis 42:4; 45:14.",
    ],
  },
  {
    id: "juda",
    answer: "Judá",
    hints: [
      "DICA 1: Teve a ideia de vender o irmão em vez de matá-lo.",
      "DICA 2: Foi enganado pela própria nora, que se disfarçou.",
      "DICA 3: Ofereceu-se para ficar preso no lugar do irmão mais novo.",
      "DICA 4: Sua tribo daria origem à família do rei Davi.",
      "DICA 5: É antepassado da tribo que leva seu nome. — Gênesis 49:10.",
    ],
  },
  {
    id: "tamar",
    answer: "Tamar",
    hints: [
      "DICA 1: Ficou viúva duas vezes ainda jovem.",
      "DICA 2: O sogro não cumpriu o que havia prometido a ela.",
      "DICA 3: Se disfarçou para conseguir o que era seu por direito.",
      "DICA 4: Deu à luz gêmeos numa situação difícil.",
      "DICA 5: Aparece na lista de antepassados de Jesus. — Mateus 1:3.",
    ],
  },
  {
    id: "rubem",
    answer: "Rubem",
    hints: [
      "DICA 1: Era o filho mais velho de Jacó.",
      "DICA 2: Sugeriu jogar o irmão numa cova em vez de matá-lo.",
      "DICA 3: Cometeu um erro grave e perdeu seu lugar de destaque.",
      "DICA 4: Ofereceu os próprios filhos como garantia ao pai.",
      "DICA 5: Era o irmão mais velho de José. — Gênesis 49:3, 4.",
    ],
  },
  {
    id: "moises",
    answer: "Moisés",
    hints: [
      "DICA 1: Foi escondido dentro de um cesto quando bebê.",
      "DICA 2: Cresceu num palácio, longe da própria família de sangue.",
      "DICA 3: Fugiu para o deserto depois de matar um homem.",
      "DICA 4: Disse a Deus que não sabia falar bem em público.",
      "DICA 5: Tirou os israelitas da escravidão no Egito. — Êxodo 3:10.",
    ],
  },
  {
    id: "arao",
    answer: "Arão",
    hints: [
      "DICA 1: Falava por outra pessoa que não gostava de falar em público.",
      "DICA 2: Ajudou a fazer um bezerro de ouro, mesmo sabendo que era errado.",
      "DICA 3: Sua vara floresceu de repente, sem explicação.",
      "DICA 4: Usava roupas especiais só permitidas a ele.",
      "DICA 5: Tornou-se o primeiro sumo sacerdote de Israel. — Êxodo 28:1.",
    ],
  },
  {
    id: "miria",
    answer: "Miriã",
    hints: [
      "DICA 1: Vigiou de longe um bebê boiando num cesto.",
      "DICA 2: Sugeriu quem poderia cuidar desse bebê.",
      "DICA 3: Cantou e dançou depois de uma grande vitória.",
      "DICA 4: Criticou o irmão e ficou coberta de doença na pele.",
      "DICA 5: Era irmã de Moisés e Arão. — Números 12:1, 10.",
    ],
  },
  {
    id: "josue",
    answer: "Josué",
    hints: [
      "DICA 1: Foi espiar uma terra e voltou dizendo que era possível conquistá-la.",
      "DICA 2: Serviu de ajudante de um grande líder por muitos anos.",
      "DICA 3: Viu um rio parar de correr para o povo atravessar.",
      "DICA 4: Mandou os soldados marcharem em silêncio ao redor de uma cidade.",
      "DICA 5: Foi nomeado publicamente por Moisés para liderar Israel antes de sua morte. — Deuteronômio 31:7, 8.",
    ],
  },
  {
    id: "calebe",
    answer: "Calebe",
    hints: [
      "DICA 1: Foi um dos doze espiões enviados a uma nova terra.",
      "DICA 2: Disse que a terra podia ser conquistada, mesmo com gigantes nela.",
      "DICA 3: Foi um dos poucos daquela geração que chegou a entrar em Canaã.",
      "DICA 4: Já com 85 anos, ainda pediu a parte mais difícil da terra.",
      "DICA 5: Recebeu Hebrom por causa de sua fé. — Josué 14:10-13.",
    ],
  },
  {
    id: "raabe",
    answer: "Raabe",
    hints: [
      "DICA 1: Morava numa cidade cercada por muros altos.",
      "DICA 2: Escondeu dois homens no telhado da própria casa.",
      "DICA 3: Amarrou um cordão vermelho na janela como sinal.",
      "DICA 4: Foi a única de sua cidade a sobreviver quando os muros caíram.",
      "DICA 5: Está na lista de antepassados de Jesus. — Mateus 1:5.",
    ],
  },
  {
    id: "balaao",
    answer: "Balaão",
    hints: [
      "DICA 1: Foi pago para fazer um trabalho espiritual.",
      "DICA 2: Sua própria montaria viu algo que ele não conseguia ver.",
      "DICA 3: Tentou amaldiçoar um povo, mas só saíam bênçãos da sua boca.",
      "DICA 4: Isso se repetiu três vezes seguidas.",
      "DICA 5: Foi pago para amaldiçoar Israel, mas só o abençoou. — Números 23:11, 12.",
    ],
  },
  {
    id: "balaque",
    answer: "Balaque",
    hints: [
      "DICA 1: Ficou com medo de um povo acampado perto de suas terras.",
      "DICA 2: Pagou um homem famoso por suas previsões para amaldiçoar esse povo.",
      "DICA 3: Ficou irritado quando esse homem só dizia coisas boas sobre eles.",
      "DICA 4: Era rei de Moabe.",
      "DICA 5: Contratou Balaão contra Israel. — Números 22:5, 6.",
    ],
  },
  {
    id: "cora",
    answer: "Corá",
    hints: [
      "DICA 1: Já tinha um bom cargo, mas queria mais poder.",
      "DICA 2: Reuniu 250 homens para apoiar sua causa contra a liderança.",
      "DICA 3: Perguntou por que só uma família podia liderar o povo.",
      "DICA 4: O chão se abriu debaixo dos pés dele e engoliu sua família.",
      "DICA 5: Liderou uma rebelião contra a liderança escolhida por Jeová. — Números 16:31, 32.",
    ],
  },
  {
    id: "debora",
    answer: "Débora",
    hints: [
      "DICA 1: As pessoas iam até uma palmeira para ouvir suas decisões.",
      "DICA 2: Tinha um cargo raro para uma mulher naquela época.",
      "DICA 3: Chamou um general que tinha medo de lutar sozinho.",
      "DICA 4: Avisou que a vitória iria para uma mulher, não para ele.",
      "DICA 5: Foi juíza e profetisa ao lado de Baraque. — Juízes 4:4, 9.",
    ],
  },
  {
    id: "baraque",
    answer: "Baraque",
    hints: [
      "DICA 1: Só foi para a guerra com uma condição.",
      "DICA 2: Enfrentou 900 carros de guerra de ferro.",
      "DICA 3: Perseguiu o general inimigo até uma tenda.",
      "DICA 4: Chegou tarde demais para pegar esse general com as próprias mãos.",
      "DICA 5: Liderou Israel à vitória ao lado de Débora. — Juízes 4:14-16.",
    ],
  },
  {
    id: "gideao",
    answer: "Gideão",
    hints: [
      "DICA 1: Estava escondido debulhando trigo quando recebeu uma visita.",
      "DICA 2: Pediu duas provas diferentes usando um pedaço de lã.",
      "DICA 3: Seu exército foi reduzido de milhares para só 300 homens.",
      "DICA 4: Usou jarros, tochas e trombetas em vez de espadas.",
      "DICA 5: Venceu um exército enorme com apenas 300 soldados. — Juízes 7:19, 20.",
    ],
  },
  {
    id: "jefte",
    answer: "Jefté",
    hints: [
      "DICA 1: Foi expulso de casa pelos próprios meio-irmãos.",
      "DICA 2: Reuniu ao seu redor homens sem casa nem dinheiro.",
      "DICA 3: Anos depois, os mesmos que o expulsaram vieram pedir sua ajuda.",
      "DICA 4: Fez uma promessa apressada antes de uma batalha importante.",
      "DICA 5: Tornou-se juiz de Israel. — Juízes 11:1, 2, 11.",
    ],
  },
  {
    id: "sansao",
    answer: "Sansão",
    hints: [
      "DICA 1: Um anjo anunciou seu nascimento antes de ele nascer.",
      "DICA 2: Nunca podia cortar o cabelo, por causa de um voto.",
      "DICA 3: Matou um leão só com as mãos.",
      "DICA 4: Uma mulher descobriu, depois de insistir muito, de onde vinha sua força.",
      "DICA 5: Derrubou um templo com as próprias mãos. — Juízes 16:30.",
    ],
  },
  {
    id: "dalila",
    answer: "Dalila",
    hints: [
      "DICA 1: Recebeu dinheiro de líderes estrangeiros por um serviço.",
      "DICA 2: Foi enganada três vezes antes de conseguir a verdade.",
      "DICA 3: Insistiu até descobrir o segredo da força de um homem.",
      "DICA 4: Cortou o cabelo dele enquanto ele dormia.",
      "DICA 5: Foi responsável pela queda de Sansão. — Juízes 16:19.",
    ],
  },
  {
    id: "noemi",
    answer: "Noemi",
    hints: [
      "DICA 1: Deixou sua terra por causa de fome.",
      "DICA 2: Perdeu o marido e os dois filhos ainda fora de casa.",
      "DICA 3: Pediu para ser chamada por outro nome, que significava amargura.",
      "DICA 4: Uma nora se recusou a deixá-la voltar sozinha para casa.",
      "DICA 5: Era sogra de Rute e bisavó do rei Davi. — Rute 1:19; 4:17.",
    ],
  },
  {
    id: "rute",
    answer: "Rute",
    hints: [
      "DICA 1: Não era do povo de Israel.",
      "DICA 2: Escolheu não voltar para sua terra natal.",
      "DICA 3: Catava restos de trigo nos campos para sobreviver.",
      "DICA 4: Deitou aos pés de um homem numa eira, seguindo um conselho.",
      "DICA 5: Está entre os antepassados listados na genealogia de Jesus. — Mateus 1:5, 6.",
    ],
  },
  {
    id: "boaz",
    answer: "Boaz",
    hints: [
      "DICA 1: Notou uma estrangeira trabalhando em seu campo.",
      "DICA 2: Mandou seus empregados deixarem comida a mais para ela, de propósito.",
      "DICA 3: Foi surpreendido à noite, por um pedido de casamento.",
      "DICA 4: Precisou negociar com outro parente antes de se casar.",
      "DICA 5: Tornou-se bisavô do rei Davi. — Rute 4:13, 17.",
    ],
  },
  {
    id: "ana",
    answer: "Ana",
    hints: [
      "DICA 1: Um sacerdote achou que ela estava bêbada, mas ela só estava triste.",
      "DICA 2: Prometeu a Deus algo que ela mais queria na vida.",
      "DICA 3: Cumpriu essa promessa mesmo custando caro para ela.",
      "DICA 4: Visitava o filho só uma vez por ano.",
      "DICA 5: Foi mãe de Samuel. — 1 Samuel 1:20, 27, 28.",
    ],
  },
  {
    id: "samuel",
    answer: "Samuel",
    hints: [
      "DICA 1: Foi morar longe da própria mãe ainda criança.",
      "DICA 2: Ouviu seu nome sendo chamado de noite e não sabia quem era.",
      "DICA 3: Precisou dar uma notícia ruim ao sacerdote que o criou.",
      "DICA 4: Escolheu dois reis diferentes para Israel.",
      "DICA 5: É citado por Pedro como o primeiro de uma longa linha de profetas de Jeová. — Atos 3:24.",
    ],
  },
  {
    id: "saul",
    answer: "Saul",
    hints: [
      "DICA 1: Saiu de casa procurando jumentas perdidas.",
      "DICA 2: Se escondeu no dia em que seria apresentado como líder.",
      "DICA 3: Ofereceu um sacrifício sem esperar o profeta chegar.",
      "DICA 4: Passou a ter ciúme e a perseguir um jovem popular.",
      "DICA 5: Tornou-se o primeiro rei de Israel. — 1 Samuel 10:1, 24.",
    ],
  },
  {
    id: "jonata",
    answer: "Jonatã",
    hints: [
      "DICA 1: Atacou um posto inimigo levando só um ajudante.",
      "DICA 2: Comeu mel sem saber que o pai tinha proibido isso.",
      "DICA 3: Fez um pacto de amizade e trocou de roupa com um amigo.",
      "DICA 4: Avisou esse amigo do perigo usando flechas.",
      "DICA 5: Foi o grande amigo de Davi. — 1 Samuel 18:1, 3, 4.",
    ],
  },
  {
    id: "davi",
    answer: "Davi",
    hints: [
      "DICA 1: Foi chamado do campo, onde cuidava de ovelhas.",
      "DICA 2: Escolheu cinco pedras de um riacho em vez de armadura.",
      "DICA 3: Foi perseguido anos por um rei que antes gostava dele.",
      "DICA 4: Escreveu muitos cânticos que estão na Bíblia.",
      "DICA 5: Tornou-se o segundo rei de Israel. — 1 Samuel 16:13.",
    ],
  },
  {
    id: "golias",
    answer: "Golias",
    hints: [
      "DICA 1: Tinha quase três metros de altura.",
      "DICA 2: Desafiou um exército, dia após dia, por quarenta dias.",
      "DICA 3: Zombou de um jovem sem armadura nem espada.",
      "DICA 4: Caiu no chão antes mesmo de entender o que aconteceu.",
      "DICA 5: Foi derrubado por uma pedrada de Davi. — 1 Samuel 17:49, 50.",
    ],
  },
  {
    id: "abigail",
    answer: "Abigail",
    hints: [
      "DICA 1: Era esperta, mas casada com um homem grosseiro.",
      "DICA 2: Agiu sozinha, sem avisar o marido, ao saber de um perigo.",
      "DICA 3: Levou comida para acalmar um homem muito irritado.",
      "DICA 4: Evitou que sangue fosse derramado sem necessidade.",
      "DICA 5: Depois da morte de Nabal, casou-se com Davi. — 1 Samuel 25:32, 33, 42.",
    ],
  },
  {
    id: "nabal",
    answer: "Nabal",
    hints: [
      "DICA 1: Tinha muitas ovelhas e cabras.",
      "DICA 2: Recebeu um pedido de ajuda simples e disse não.",
      "DICA 3: Foi grosseiro com quem havia protegido seus rebanhos de graça.",
      "DICA 4: A esposa dele precisou agir escondida para evitar um problema grave.",
      "DICA 5: Seu nome, em hebraico, significava tolo. — 1 Samuel 25:25.",
    ],
  },
  {
    id: "nata",
    answer: "Natã",
    hints: [
      "DICA 1: Contou uma história sobre um homem rico e a ovelha de um pobre.",
      "DICA 2: A história deixou o ouvinte com muita raiva.",
      "DICA 3: Precisou dizer que a história era, na verdade, sobre ele mesmo.",
      "DICA 4: Corrigiu um rei que havia feito algo muito errado.",
      "DICA 5: Foi o profeta que corrigiu Davi pelo pecado com Bate-Seba. — 2 Samuel 12:7.",
    ],
  },
  {
    id: "bateseba",
    answer: "Bate-Seba",
    hints: [
      "DICA 1: Foi vista tomando banho por um rei, do alto do palácio.",
      "DICA 2: O marido dela foi mandado para a batalha mais perigosa de propósito.",
      "DICA 3: Perdeu o primeiro bebê que teve com o rei.",
      "DICA 4: Anos depois, defendeu o direito do próprio filho ao trono.",
      "DICA 5: Tornou-se mãe do rei Salomão. — 1 Reis 1:15-17.",
    ],
  },
  {
    id: "absalao",
    answer: "Absalão",
    hints: [
      "DICA 1: Tinha cabelos muito pesados, cortados só uma vez por ano.",
      "DICA 2: Esperou dois anos para se vingar do irmão.",
      "DICA 3: Sentava-se na porta da cidade conquistando a simpatia do povo.",
      "DICA 4: Ficou preso pelos cabelos numa árvore.",
      "DICA 5: Rebelou-se contra o próprio pai, o rei Davi. — 2 Samuel 18:9, 14.",
    ],
  },
  {
    id: "amnom",
    answer: "Amnom",
    hints: [
      "DICA 1: Fingiu estar doente para conseguir algo que queria.",
      "DICA 2: Seguiu o conselho de um primo, e isso deu errado.",
      "DICA 3: Fez mal à própria irmã.",
      "DICA 4: Foi morto numa festa, dois anos depois.",
      "DICA 5: Era filho mais velho de Davi e foi morto por ordem de Absalão. — 2 Samuel 13:28, 29.",
    ],
  },
  {
    id: "joabe",
    answer: "Joabe",
    hints: [
      "DICA 1: Comandava exércitos, mas nem sempre seguia ordens.",
      "DICA 2: Colocou um soldado leal na linha de frente para ele morrer.",
      "DICA 3: Matou, sem permissão, dois de seus rivais.",
      "DICA 4: Agarrou o altar buscando proteção, mas foi morto mesmo assim.",
      "DICA 5: Foi o comandante do exército de Davi. — 2 Samuel 8:16; 1 Reis 2:28-34.",
    ],
  },
  {
    id: "urias",
    answer: "Urias",
    hints: [
      "DICA 1: Recusou-se a ir para casa enquanto seus amigos estavam em guerra.",
      "DICA 2: Levou, sem saber, uma carta com sua própria sentença de morte.",
      "DICA 3: Foi deixado sozinho na parte mais perigosa da batalha.",
      "DICA 4: Sua morte foi ordenada pelo próprio rei.",
      "DICA 5: Era o marido de Bate-Seba, morto por ordem de Davi. — 2 Samuel 11:14, 15, 17.",
    ],
  },
  {
    id: "adonias",
    answer: "Adonias",
    hints: [
      "DICA 1: Fez uma festa para se declarar rei antes da hora certa.",
      "DICA 2: Contou com o apoio de um general e um sacerdote.",
      "DICA 3: Ficou assustado ao ouvir trombetas anunciando outra coroação.",
      "DICA 4: Pediu para se casar com a jovem que cuidava do rei idoso.",
      "DICA 5: Tentou tomar o trono de Davi antes de Salomão. — 1 Reis 1:5, 24, 25.",
    ],
  },
  {
    id: "salomao",
    answer: "Salomão",
    hints: [
      "DICA 1: Deus deixou ele pedir qualquer coisa que quisesse.",
      "DICA 2: Propôs dividir um bebê ao meio para resolver uma disputa.",
      "DICA 3: Construiu um templo que levou sete anos para ficar pronto.",
      "DICA 4: Recebeu a visita de uma rainha que veio testar sua fama.",
      "DICA 5: Era filho de Davi e Bate-Seba, reinou depois do pai. — 1 Reis 3:12.",
    ],
  },
  {
    id: "rainha_de_saba",
    answer: "Rainha de Sabá",
    hints: [
      "DICA 1: Veio de uma terra distante, ao sul da Arábia.",
      "DICA 2: Trouxe ouro, especiarias e pedras preciosas.",
      "DICA 3: Fez perguntas difíceis só para testar a fama de um rei.",
      "DICA 4: Ficou muito impressionada com o que viu.",
      "DICA 5: Foi visitar Salomão por causa de sua sabedoria. — 1 Reis 10:1, 4, 5.",
    ],
  },
  {
    id: "roboao",
    answer: "Roboão",
    hints: [
      "DICA 1: Herdou um reino rico, mas não a sabedoria do pai.",
      "DICA 2: Recebeu dois conselhos diferentes e escolheu o pior.",
      "DICA 3: Prometeu governar de forma ainda mais dura que o pai.",
      "DICA 4: Viu quase todo o reino se recusar a segui-lo depois disso.",
      "DICA 5: Era filho de Salomão e viu o reino se dividir. — 1 Reis 12:13-16.",
    ],
  },
  {
    id: "jeroboao",
    answer: "Jeroboão",
    hints: [
      "DICA 1: Um profeta rasgou uma capa nova em doze pedaços e lhe deu dez.",
      "DICA 2: Não queria que o povo continuasse indo ao templo em Jerusalém.",
      "DICA 3: Mandou fazer dois bezerros de ouro para resolver esse problema.",
      "DICA 4: Sua mão ficou paralisada ao tentar prender um homem de Deus.",
      "DICA 5: Foi o primeiro rei do reino de dez tribos, Israel. — 1 Reis 12:28; 13:4.",
    ],
  },
  {
    id: "acabe",
    answer: "Acabe",
    hints: [
      "DICA 1: Ficou de mau humor porque um vizinho não quis vender a vinha dele.",
      "DICA 2: Deixava a esposa tomar decisões que ele mesmo evitava tomar.",
      "DICA 3: Chamou um profeta de Deus de encrenqueiro.",
      "DICA 4: Se disfarçou para entrar na batalha, mas foi atingido mesmo assim.",
      "DICA 5: Foi um dos reis mais maus de Israel, casado com Jezabel. — 1 Reis 16:30; 22:34.",
    ],
  },
  {
    id: "jezabel",
    answer: "Jezabel",
    hints: [
      "DICA 1: Não era de Israel e trouxe consigo um deus estrangeiro.",
      "DICA 2: Sustentava centenas de profetas de um falso deus.",
      "DICA 3: Mentiu para condenar um homem inocente por causa de uma vinha.",
      "DICA 4: Se arrumou toda antes de ser jogada de uma janela.",
      "DICA 5: Era esposa do rei Acabe e perseguia os servos de Jeová. — 1 Reis 21:23-25.",
    ],
  },
  {
    id: "obadias",
    answer: "Obadias",
    hints: [
      "DICA 1: Trabalhava na casa de um rei mau.",
      "DICA 2: Escondeu 100 profetas em cavernas para protegê-los.",
      "DICA 3: Foi procurar água numa terra sem chuva.",
      "DICA 4: Ficou nervoso ao encontrar alguém que o rei procurava havia tempo.",
      "DICA 5: Trabalhava para o rei Acabe e protegeu profetas de Jeová. — 1 Reis 18:3, 4.",
    ],
  },
  {
    id: "elias",
    answer: "Elias",
    hints: [
      "DICA 1: Anunciou que não ia chover até ele mandar.",
      "DICA 2: Recebia comida trazida por pássaros.",
      "DICA 3: Enfrentou sozinho 450 homens num monte.",
      "DICA 4: Pediu para morrer logo depois de sua maior vitória.",
      "DICA 5: Desafiou os profetas de Baal no monte Carmelo. — 1 Reis 18:38, 39; 19:4.",
    ],
  },
  {
    id: "eliseu",
    answer: "Eliseu",
    hints: [
      "DICA 1: Estava arando com bois quando uma capa caiu sobre ele.",
      "DICA 2: Pediu uma quantidade dobrada de espírito antes de uma despedida.",
      "DICA 3: Viu o mestre subir num redemoinho e pegou a capa que caiu.",
      "DICA 4: Fez até seus próprios ossos, depois de morto, trazer alguém de volta à vida.",
      "DICA 5: Deu continuidade ao trabalho de Elias. — 2 Reis 2:9-13.",
    ],
  },
  {
    id: "naama",
    answer: "Naamã",
    hints: [
      "DICA 1: Comandava um exército, mas tinha uma doença de pele grave.",
      "DICA 2: Uma jovem escrava indicou onde ele poderia buscar cura.",
      "DICA 3: Ficou irritado por a solução ser simples demais.",
      "DICA 4: Precisou entrar num rio sete vezes.",
      "DICA 5: Foi curado da lepra por seguir a orientação de Eliseu. — 2 Reis 5:14.",
    ],
  },
  {
    id: "jonas",
    answer: "Jonas",
    hints: [
      "DICA 1: Pegou um navio para o lado errado da missão.",
      "DICA 2: Pediu para ser jogado ao mar durante uma tempestade.",
      "DICA 3: Ficou três dias dentro de um peixe grande.",
      "DICA 4: Ficou bravo quando uma planta que dava sombra secou.",
      "DICA 5: Ficou revoltado quando Jeová poupou uma cidade inimiga depois que ela se arrependeu. — Mateus 12:41.",
    ],
  },
  {
    id: "atalia",
    answer: "Atalia",
    hints: [
      "DICA 1: Ao saber que o filho tinha morrido, tomou uma atitude terrível.",
      "DICA 2: Mandou matar quase toda a própria família para ficar no poder.",
      "DICA 3: Um bebê ficou escondido dela por seis anos.",
      "DICA 4: Gritou 'traição' ao ver que tinha sido enganada.",
      "DICA 5: Governou Judá sozinha por seis anos. — 2 Reis 11:1-3, 14.",
    ],
  },
  {
    id: "manasses",
    answer: "Manassés",
    hints: [
      "DICA 1: Virou rei com só 12 anos de idade.",
      "DICA 2: Reinou mais tempo do que qualquer outro rei de Judá.",
      "DICA 3: Foi levado preso, com um gancho no nariz.",
      "DICA 4: Ficou humilde e pediu perdão a Deus na prisão.",
      "DICA 5: Foi restaurado ao trono depois de se arrepender. — 2 Crônicas 33:11-13.",
    ],
  },
  {
    id: "uzias",
    answer: "Uzias",
    hints: [
      "DICA 1: Virou rei com 16 anos e reinou por mais de 50 anos.",
      "DICA 2: Deixou Jerusalém mais forte, com torres e armas novas.",
      "DICA 3: Tentou fazer um trabalho que só os sacerdotes podiam fazer.",
      "DICA 4: Ficou com uma doença de pele bem na hora em que se irritou.",
      "DICA 5: Foi castigado com lepra por tentar oferecer incenso no templo. — 2 Crônicas 26:19-21.",
    ],
  },
  {
    id: "ezequias",
    answer: "Ezequias",
    hints: [
      "DICA 1: Reabriu as portas do templo, que estavam fechadas.",
      "DICA 2: Levou uma carta de ameaça até o templo para orar.",
      "DICA 3: Ficou doente e chorou pedindo para viver mais tempo.",
      "DICA 4: Ganhou 15 anos extras de vida.",
      "DICA 5: Confiou em Jeová diante da ameaça do rei Senaqueribe. — 2 Reis 19:14, 15; 20:6.",
    ],
  },
  {
    id: "senaqueribe",
    answer: "Senaqueribe",
    hints: [
      "DICA 1: Conquistou várias cidades antes de chegar perto de Jerusalém.",
      "DICA 2: Mandou um homem zombar da confiança de um povo em Deus.",
      "DICA 3: Perdeu 185 mil soldados numa única noite.",
      "DICA 4: Era o rei mais poderoso de sua época.",
      "DICA 5: Era rei da Assíria e ameaçou Jerusalém. — 2 Reis 19:35, 36.",
    ],
  },
  {
    id: "rabsaque",
    answer: "Rabsaqué",
    hints: [
      "DICA 1: Falou em hebraico de propósito, para os soldados nos muros entenderem.",
      "DICA 2: Tentou convencer um povo de que Deus não podia salvá-lo.",
      "DICA 3: Comparou a ajuda que Israel esperava a uma vara quebrada.",
      "DICA 4: Voltou sem saber da grande derrota que aconteceria logo depois.",
      "DICA 5: Falava em nome do rei Senaqueribe diante de Jerusalém. — 2 Reis 18:28, 29.",
    ],
  },
  {
    id: "josias",
    answer: "Josias",
    hints: [
      "DICA 1: Virou rei com só 8 anos de idade.",
      "DICA 2: Um livro perdido foi encontrado durante um reparo no templo.",
      "DICA 3: Rasgou as próprias roupas ao ouvir o que estava escrito ali.",
      "DICA 4: Destruiu altares falsos que existiam havia anos.",
      "DICA 5: Fez uma grande limpeza na adoração de Judá. — 2 Reis 22:11; 23:25.",
    ],
  },
  {
    id: "isaias",
    answer: "Isaías",
    hints: [
      "DICA 1: Viu, numa visão, seres cobrindo o rosto diante de um trono.",
      "DICA 2: Se sentiu impuro demais depois dessa visão.",
      "DICA 3: Um carvão em brasa tocou seus lábios.",
      "DICA 4: Escreveu, bem antes, sobre o nascimento e a morte do Messias.",
      "DICA 5: O rei Ezequias mandou consultá-lo durante a ameaça assíria. — 2 Reis 19:2.",
    ],
  },
  {
    id: "jeremias",
    answer: "Jeremias",
    hints: [
      "DICA 1: Disse que era jovem demais para a missão.",
      "DICA 2: Foi proibido de se casar como sinal do que viria.",
      "DICA 3: Foi jogado numa cisterna de lama e quase morreu ali.",
      "DICA 4: Chorou muito pela destruição de sua própria cidade.",
      "DICA 5: Suas profecias sobre a duração do exílio foram lidas por outro profeta décadas depois. — Daniel 9:2.",
    ],
  },
  {
    id: "ezequiel",
    answer: "Ezequiel",
    hints: [
      "DICA 1: Vivia longe de casa, à beira de um rio.",
      "DICA 2: Viu rodas dentro de rodas, cheias de olhos.",
      "DICA 3: Ficou mudo por um bom tempo.",
      "DICA 4: Viu, numa visão, ossos secos ganhando vida num vale.",
      "DICA 5: Teve a visão do vale cheio de ossos secos que ganharam vida, símbolo da restauração de Israel. — relato desse profeta exilado às margens do rio Quebar.",
    ],
  },
  {
    id: "daniel",
    answer: "Daniel",
    hints: [
      "DICA 1: Foi levado jovem para servir num palácio estrangeiro.",
      "DICA 2: Comeu só legumes e água por dez dias como um teste.",
      "DICA 3: Explicou um sonho que nem o rei conseguia lembrar.",
      "DICA 4: Continuou orando mesmo depois de uma lei proibir isso.",
      "DICA 5: É citado, ao lado de Noé e Jó, como exemplo de justiça reconhecido por outro profeta. — Ezequiel 14:14.",
    ],
  },
  {
    id: "tres_hebreus",
    answer: "Sadraque, Mesaque e Abednego",
    hints: [
      "DICA 1: Foram levados junto com Daniel para servir num palácio estrangeiro.",
      "DICA 2: Não quiseram se curvar diante de uma estátua de ouro.",
      "DICA 3: Um forno foi aquecido sete vezes mais forte só por causa deles.",
      "DICA 4: Uma quarta pessoa apareceu andando com eles dentro do fogo.",
      "DICA 5: Saíram do fogo sem nem cheiro de fumaça. — Daniel 3:19, 25, 27.",
    ],
  },
  {
    id: "belsazar",
    answer: "Belsazar",
    hints: [
      "DICA 1: Fez uma grande festa na mesma noite em que seu reino caiu.",
      "DICA 2: Bebeu vinho em copos sagrados tirados do templo de Jerusalém.",
      "DICA 3: Uma mão sozinha apareceu escrevendo na parede.",
      "DICA 4: Ninguém no palácio sabia ler aquelas palavras.",
      "DICA 5: Morreu na mesma noite em que a Babilônia caiu. — Daniel 5:1, 5, 30.",
    ],
  },
  {
    id: "dario",
    answer: "Dario",
    hints: [
      "DICA 1: Dividiu seu reino entre vários administradores.",
      "DICA 2: Assinou uma lei sem saber a real intenção dela.",
      "DICA 3: Passou a noite sem dormir, preocupado com um amigo.",
      "DICA 4: Correu ao amanhecer até um poço fundo.",
      "DICA 5: Era o rei nos dias em que Daniel foi jogado na cova dos leões. — Daniel 6:14, 18, 19.",
    ],
  },
  {
    id: "ciro",
    answer: "Ciro",
    hints: [
      "DICA 1: Seu nome foi escrito numa profecia mais de cem anos antes de ele nascer.",
      "DICA 2: Conquistou a maior potência do mundo numa única noite.",
      "DICA 3: Um profeta já tinha dito até como ele entraria naquela cidade.",
      "DICA 4: Assinou uma ordem que deixou um povo voltar para casa.",
      "DICA 5: Permitiu que os judeus voltassem para reconstruir Jerusalém. — Esdras 1:1, 2.",
    ],
  },
  {
    id: "jo",
    answer: "Jó",
    hints: [
      "DICA 1: Perdeu quase tudo o que tinha num só dia.",
      "DICA 2: Três amigos vieram consolá-lo, mas depois o acusaram de culpado.",
      "DICA 3: Chegou a amaldiçoar o próprio dia de nascimento, de tanta dor.",
      "DICA 4: Deus respondeu suas perguntas fazendo outras perguntas.",
      "DICA 5: É citado, ao lado de Noé e Daniel, como exemplo de justiça. — Ezequiel 14:14.",
    ],
  },
  {
    id: "ester",
    answer: "Ester",
    hints: [
      "DICA 1: Escondeu de onde vinha, a pedido de um parente.",
      "DICA 2: Foi escolhida entre várias jovens para um lugar importante.",
      "DICA 3: Jejuou por três dias antes de fazer algo arriscado.",
      "DICA 4: Fez dois jantares antes de contar o verdadeiro motivo.",
      "DICA 5: Arriscou a vida ao se apresentar ao rei persa sem ter sido chamada, salvando seu povo de um extermínio planejado. — relato da preservação dos judeus no Império Persa.",
    ],
  },
  {
    id: "mordecai",
    answer: "Mordecai",
    hints: [
      "DICA 1: Criou uma prima que havia perdido os pais.",
      "DICA 2: Não quis se curvar diante de um homem poderoso.",
      "DICA 3: Descobriu um plano contra a vida do rei.",
      "DICA 4: Desfilou pela cidade com roupas do rei, por ordem do próprio inimigo.",
      "DICA 5: Incentivou Ester a ser corajosa para salvar os judeus. — Ester 4:13, 14.",
    ],
  },
  {
    id: "hama",
    answer: "Hamã",
    hints: [
      "DICA 1: Queria que todos se curvassem diante dele.",
      "DICA 2: Mandou construir uma forca bem alta para um inimigo.",
      "DICA 3: Precisou homenagear, pelas ruas, justamente quem ele mais odiava.",
      "DICA 4: A esposa dele avisou que ele não venceria contra aquele povo.",
      "DICA 5: Acabou enforcado na forca que tinha feito para outro. — Ester 7:9, 10.",
    ],
  },
  {
    id: "assuero",
    answer: "Assuero",
    hints: [
      "DICA 1: Governava um império enorme, da Índia até a Etiópia.",
      "DICA 2: Fez uma festa de riqueza que durou 180 dias.",
      "DICA 3: Ficou furioso quando a esposa não quis ir a um jantar.",
      "DICA 4: Escolheu uma nova rainha entre várias jovens.",
      "DICA 5: Era o rei persa que se casou com Ester. — Ester 2:16, 17.",
    ],
  },
  {
    id: "vasti",
    answer: "Vasti",
    hints: [
      "DICA 1: Fazia uma festa própria só para as mulheres do palácio.",
      "DICA 2: Recebeu uma ordem do marido no meio de uma grande festa.",
      "DICA 3: Não quis obedecer, mesmo sendo o rei quem pediu.",
      "DICA 4: Perdeu seu lugar de rainha por causa disso.",
      "DICA 5: Era rainha antes de Ester. — Ester 1:11, 12, 19.",
    ],
  },
  {
    id: "esdras",
    answer: "Esdras",
    hints: [
      "DICA 1: Se preparou muito antes de ensinar aos outros.",
      "DICA 2: Liderou um grupo grande numa viagem de volta para casa.",
      "DICA 3: Não pediu soldados ao rei para se proteger na viagem.",
      "DICA 4: Arrancou os próprios cabelos ao ver algo muito errado no povo.",
      "DICA 5: Liderou um grupo de judeus numa longa viagem de volta a Jerusalém, recusando escolta armada e confiando só em Jeová. — relato do retorno do exílio e da leitura pública da Lei.",
    ],
  },
  {
    id: "neemias",
    answer: "Neemias",
    hints: [
      "DICA 1: Trabalhava numa função de confiança para um rei estrangeiro.",
      "DICA 2: Chorou dias seguidos por notícias ruins de sua cidade natal.",
      "DICA 3: Inspecionou os danos de noite, sem contar seus planos a ninguém.",
      "DICA 4: Fez o povo trabalhar com uma ferramenta numa mão e uma arma na outra.",
      "DICA 5: Serviu como copeiro de confiança de um rei persa antes de pedir licença para reconstruir os muros de sua cidade natal. — relato da reconstrução dos muros de Jerusalém em 52 dias.",
    ],
  },
  {
    id: "oseias",
    answer: "Oséias",
    hints: [
      "DICA 1: Recebeu uma ordem incomum sobre com quem se casar.",
      "DICA 2: Sua própria família virou um exemplo para o povo entender.",
      "DICA 3: Deu nomes tristes aos filhos, com significados especiais.",
      "DICA 4: Comparou o amor de Deus ao de um marido fiel.",
      "DICA 5: Recebeu instrução para se casar de um jeito que ilustrasse a infidelidade de Israel a Jeová. — Mateus 2:15.",
    ],
  },
  {
    id: "joel",
    answer: "Joel",
    hints: [
      "DICA 1: Descreveu gafanhotos comendo tudo pela frente.",
      "DICA 2: Comparou esses insetos a um exército em marcha.",
      "DICA 3: Prometeu que Deus derramaria seu espírito sobre todo tipo de pessoa.",
      "DICA 4: Essa profecia foi citada séculos depois em Jerusalém.",
      "DICA 5: Foi profeta em Judá; sua profecia é citada em Atos 2:16-18.",
    ],
  },
  {
    id: "amos",
    answer: "Amós",
    hints: [
      "DICA 1: Cuidava de ovelhas e colhia figos antes de virar profeta.",
      "DICA 2: Foi enviado ao reino vizinho, não ao seu próprio.",
      "DICA 3: Um sacerdote tentou mandá-lo profetizar em outro lugar.",
      "DICA 4: Denunciou comerciantes que enganavam os pobres nos pesos.",
      "DICA 5: Foi mandado embora por um sacerdote que não gostou de suas mensagens contra Israel. — Atos 15:15-17.",
    ],
  },
  {
    id: "miqueias",
    answer: "Miqueias",
    hints: [
      "DICA 1: Viveu na mesma época de um profeta bem mais famoso, Isaías.",
      "DICA 2: Disse que certos líderes tratavam o povo como comida.",
      "DICA 3: Apontou, séculos antes, a cidade onde o Messias nasceria.",
      "DICA 4: Resumiu em poucas palavras o que Deus pede de cada pessoa.",
      "DICA 5: Sua profecia sobre o local de nascimento do Messias foi citada diante de Herodes. — Mateus 2:5, 6.",
    ],
  },
  {
    id: "naum",
    answer: "Naum",
    hints: [
      "DICA 1: Sua mensagem era toda voltada a uma cidade inimiga.",
      "DICA 2: Essa cidade já tinha se arrependido antes, num livro anterior.",
      "DICA 3: Descreveu carros de guerra correndo loucos pelas ruas da cidade.",
      "DICA 4: Anunciou o fim da crueldade dessa nação.",
      "DICA 5: Anunciou a queda definitiva da mesma cidade que antes tinha se arrependido com a pregação de Jonas. — 2 Reis 19:36, 37.",
    ],
  },
  {
    id: "habacuque",
    answer: "Habacuque",
    hints: [
      "DICA 1: Perguntou a Deus por que ele deixava tanta injustiça acontecer.",
      "DICA 2: Ficou surpreso ao saber quem seria usado como castigo.",
      "DICA 3: Subiu numa torre só para esperar a resposta de Deus.",
      "DICA 4: Disse que se alegraria mesmo se tudo desse errado.",
      "DICA 5: Perguntou a Jeová por que ele usaria os babilônios, ainda mais maus, para castigar Judá. — 2 Crônicas 36:17.",
    ],
  },
  {
    id: "sofonias",
    answer: "Sofonias",
    hints: [
      "DICA 1: Serviu no tempo de um rei conhecido por grandes mudanças religiosas.",
      "DICA 2: Avisou sobre um dia próximo, cheio de angústia.",
      "DICA 3: Pediu para o povo humilde buscar justiça antes que fosse tarde.",
      "DICA 4: Prometeu que um pequeno grupo fiel sobreviveria.",
      "DICA 5: Profetizou nos mesmos dias em que esse rei promoveu uma grande reforma religiosa. — 2 Reis 22:1, 2.",
    ],
  },
  {
    id: "ageu",
    answer: "Ageu",
    hints: [
      "DICA 1: Serviu logo depois de um grupo voltar do exílio.",
      "DICA 2: Perguntou por que as casas do povo estavam prontas e o templo não.",
      "DICA 3: Comparou isso a ganhar dinheiro que escapa por um saco furado.",
      "DICA 4: Sua mensagem animou o povo em poucas semanas.",
      "DICA 5: Incentivou, ao lado de outro profeta da mesma época, a retomada da obra do templo. — Esdras 5:1, 2.",
    ],
  },
  {
    id: "zacarias_profeta",
    answer: "Zacarias",
    hints: [
      "DICA 1: Trabalhou junto com outro profeta logo depois do exílio.",
      "DICA 2: Viu, numa visão, um homem medindo Jerusalém com um cordel.",
      "DICA 3: Viu um candelabro de ouro com duas oliveiras do lado.",
      "DICA 4: Escreveu sobre um rei que chegaria montado num jumento.",
      "DICA 5: Incentivou a reconstrução do templo, ao lado de Ageu. — Esdras 5:1, 2.",
    ],
  },
  {
    id: "malaquias",
    answer: "Malaquias",
    hints: [
      "DICA 1: Serviu numa época em que o templo já estava pronto de novo.",
      "DICA 2: Repreendeu sacerdotes que ofereciam animais doentes a Deus.",
      "DICA 3: Criticou maridos que abandonavam as esposas por qualquer motivo.",
      "DICA 4: Falou de um mensageiro que prepararia o caminho para alguém maior.",
      "DICA 5: Anunciou o envio de um mensageiro que prepararia caminho antes da chegada do Senhor ao templo. — Mateus 11:10.",
    ],
  },
  {
    id: "melquisedeque",
    answer: "Melquisedeque",
    hints: [
      "DICA 1: Aparece de repente num relato antigo, sem contar sua família.",
      "DICA 2: Era rei e sacerdote ao mesmo tempo.",
      "DICA 3: Saiu ao encontro de um guerreiro que voltava de uma batalha.",
      "DICA 4: Deu pão e vinho antes de abençoar esse homem.",
      "DICA 5: Era rei e sacerdote, e abençoou Abraão. — Gênesis 14:18-20.",
    ],
  },
  {
    id: "maria_mae_jesus",
    answer: "Maria",
    hints: [
      "DICA 1: Um anjo apareceu a ela enquanto ainda era só noiva, não casada.",
      "DICA 2: Uma parenta mais velha sentiu o próprio bebê se mexer ao ouvi-la chegar.",
      "DICA 3: Deu à luz numa manjedoura, longe de casa, por causa de um recenseamento romano.",
      "DICA 4: Guardava, sem contar a ninguém, tudo o que ouvia sobre o próprio filho.",
      "DICA 5: Foi escolhida por Jeová para dar à luz o Messias prometido. — Lucas 1:31.",
    ],
  },
  {
    id: "jose_marido_maria",
    answer: "José",
    hints: [
      "DICA 1: Pensou em terminar um noivado em segredo, para não expor a noiva.",
      "DICA 2: Um anjo o convenceu, num sonho, a não desistir do casamento.",
      "DICA 3: Fugiu de madrugada para outro país para proteger a família.",
      "DICA 4: Trabalhava com madeira, construindo e consertando objetos.",
      "DICA 5: Criou Jesus como próprio filho, embora não fosse seu pai biológico. — Mateus 1:24.",
    ],
  },
  {
    id: "isabel",
    answer: "Isabel",
    hints: [
      "DICA 1: Era parente de uma jovem que recebeu uma notícia impossível de acreditar.",
      "DICA 2: Passou a maior parte da vida adulta sem conseguir engravidar.",
      "DICA 3: Sentiu o próprio bebê se mexer com força ao ouvir uma saudação.",
      "DICA 4: Escondeu-se em casa por cinco meses depois de engravidar já idosa.",
      "DICA 5: Deu à luz o primo de Jesus, que prepararia o caminho para ele. — Lucas 1:57.",
    ],
  },
  {
    id: "zacarias_pai_joao",
    answer: "Zacarias",
    hints: [
      "DICA 1: Foi escolhido por sorteio para entrar sozinho num compartimento sagrado do templo.",
      "DICA 2: Duvidou da mensagem de um anjo e ficou sem conseguir falar.",
      "DICA 3: Passou meses se comunicando só por gestos e por escrito.",
      "DICA 4: Escreveu, numa tabuinha, um nome que ninguém da família usava antes.",
      "DICA 5: Foi pai do homem que batizaria Jesus. — Lucas 1:63, 64.",
    ],
  },
  {
    id: "joao_batista",
    answer: "João Batista",
    hints: [
      "DICA 1: Vestia roupas feitas de pelo de camelo.",
      "DICA 2: Comia gafanhotos e mel selvagem no deserto.",
      "DICA 3: Chamava líderes religiosos de ninhada de víboras, sem medo.",
      "DICA 4: Disse não ser digno nem de desamarrar as sandálias de quem viria depois dele.",
      "DICA 5: Batizou Jesus no rio Jordão. — Mateus 3:13.",
    ],
  },
  {
    id: "simeao_templo",
    answer: "Simeão",
    hints: [
      "DICA 1: Recebeu a promessa de que só morreria depois de ver algo especial.",
      "DICA 2: Foi guiado pelo espírito santo a entrar no templo num dia certo.",
      "DICA 3: Pegou nos braços uma criança de poucos dias de vida.",
      "DICA 4: Avisou a mãe dessa criança que uma espada atravessaria sua própria alma.",
      "DICA 5: Reconheceu Jesus, ainda bebê, como o meio de salvação enviado por Jeová. — Lucas 2:28-30.",
    ],
  },
  {
    id: "ana_profetisa",
    answer: "Ana",
    hints: [
      "DICA 1: Ficou viúva depois de só sete anos de casamento.",
      "DICA 2: Praticamente não saía do templo, servindo dia e noite.",
      "DICA 3: Já tinha idade bem avançada quando um casal chegou com um bebê.",
      "DICA 4: Passou a falar dessa criança a todos que esperavam a libertação de Jerusalém.",
      "DICA 5: Reconheceu, como profetisa, o significado do nascimento de Jesus. — Lucas 2:36-38.",
    ],
  },
  {
    id: "pedro",
    answer: "Pedro",
    hints: [
      "DICA 1: Trabalhava pescando, com redes, junto com um irmão.",
      "DICA 2: Caminhou sobre a água por alguns instantes, até duvidar e começar a afundar.",
      "DICA 3: Cortou a orelha de um homem na noite em que Jesus foi preso.",
      "DICA 4: Negou conhecer Jesus três vezes antes de um galo cantar.",
      "DICA 5: Recebeu de Jesus a ordem de alimentar suas ovelhas, junto ao mar da Galileia. — João 21:15-17.",
    ],
  },
  {
    id: "andre",
    answer: "André",
    hints: [
      "DICA 1: Antes de seguir Jesus, era discípulo de um pregador do deserto.",
      "DICA 2: Foi um dos dois primeiros a passar a acompanhar Jesus de perto.",
      "DICA 3: Correu para contar a novidade a um irmão mais impulsivo do que ele.",
      "DICA 4: Apontou, diante de uma multidão faminta, um menino com pães e peixes.",
      "DICA 5: Levou o próprio irmão, que se tornaria apóstolo destacado, até Jesus. — João 1:40-42.",
    ],
  },
  {
    id: "tiago_zebedeu",
    answer: "Tiago",
    hints: [
      "DICA 1: Estava consertando redes de pesca, ao lado do pai, quando foi chamado.",
      "DICA 2: Recebeu, junto com um irmão, um apelido ligado a trovão.",
      "DICA 3: Sugeriu, com esse irmão, que fogo caísse do céu sobre uma vila que os rejeitou.",
      "DICA 4: Foi morto à espada por ordem de um rei, antes de qualquer outro apóstolo.",
      "DICA 5: Era irmão do apóstolo que escreveu sobre visões numa ilha. — Atos 12:2.",
    ],
  },
  {
    id: "joao_apostolo",
    answer: "João",
    hints: [
      "DICA 1: Trabalhava com redes de pesca, junto com o pai e um irmão.",
      "DICA 2: Ficou tão perto de Jesus, numa refeição, que se reclinou ao seu lado.",
      "DICA 3: Foi o único apóstolo mencionado como presente na execução de Jesus.",
      "DICA 4: Viveu exilado numa ilha por causa de sua pregação.",
      "DICA 5: Recebeu, nessa ilha, visões que registrou num livro profético. — Revelação 1:9.",
    ],
  },
  {
    id: "filipe_apostolo",
    answer: "Filipe",
    hints: [
      "DICA 1: Vinha da mesma cidade natal de dois outros pescadores que já seguiam Jesus.",
      "DICA 2: Correu para contar a um amigo cético sobre alguém escrito nos livros de Moisés.",
      "DICA 3: Foi testado por Jesus com uma pergunta sobre como alimentar uma multidão.",
      "DICA 4: Alguns gregos se aproximaram justamente dele, pedindo para ver Jesus.",
      "DICA 5: Levou até Jesus um amigo que duvidava que algo bom viesse de Nazaré. — João 1:45, 46.",
    ],
  },
  {
    id: "bartolomeu",
    answer: "Bartolomeu",
    hints: [
      "DICA 1: Duvidou, a princípio, que algo bom pudesse vir de uma certa cidade.",
      "DICA 2: Estava debaixo de uma figueira quando Jesus já sabia onde ele estava.",
      "DICA 3: Recebeu um elogio raro de Jesus, por não ter engano algum nele.",
      "DICA 4: É citado com outro nome na maioria das listas de apóstolos.",
      "DICA 5: Foi levado a Jesus por um amigo chamado Filipe. — João 1:47, 48.",
    ],
  },
  {
    id: "tome",
    answer: "Tomé",
    hints: [
      "DICA 1: Uma vez, propôs que todos fossem morrer junto com Jesus, sem hesitar.",
      "DICA 2: Não estava presente quando os outros viram Jesus ressuscitado pela primeira vez.",
      "DICA 3: Disse que só acreditaria depois de tocar com os próprios dedos nas feridas.",
      "DICA 4: Uma semana depois, teve exatamente a chance que havia pedido.",
      "DICA 5: Passou de forte dúvida a plena convicção diante do Cristo ressuscitado. — João 20:27, 28.",
    ],
  },
  {
    id: "mateus",
    answer: "Mateus",
    hints: [
      "DICA 1: Estava sentado numa mesa de cobrança quando ouviu apenas duas palavras.",
      "DICA 2: Largou o próprio negócio na hora, sem hesitar.",
      "DICA 3: Organizou uma festa em casa, reunindo antigos colegas de profissão mal vista.",
      "DICA 4: Registrou com atenção especial o cumprimento de várias profecias antigas.",
      "DICA 5: Era cobrador de impostos antes de se tornar apóstolo, e depois escreveu um relato sobre a vida de Jesus. — Marcos 2:14.",
    ],
  },
  {
    id: "tiago_alfeu",
    answer: "Tiago, filho de Alfeu",
    hints: [
      "DICA 1: Compartilha o primeiro nome com outro apóstolo bem mais citado.",
      "DICA 2: Aparece nas listas dos doze apóstolos, mas quase nada mais foi registrado sobre ele.",
      "DICA 3: É às vezes descrito com uma palavra que sugere ser mais jovem ou mais baixo.",
      "DICA 4: Sua identidade é frequentemente confundida com a de outro discípulo de mesmo nome.",
      "DICA 5: Foi um dos doze apóstolos, mas o menos mencionado deles. — Lucas 6:15.",
    ],
  },
  {
    id: "judas_tadeu",
    answer: "Judas Tadeu",
    hints: [
      "DICA 1: Divide o primeiro nome com uma figura bem mais lembrada, e por motivos ruins.",
      "DICA 2: Perguntou a Jesus por que ele só se revelaria aos discípulos, e não ao mundo todo.",
      "DICA 3: Fez essa pergunta na última noite de Jesus com o grupo, antes da prisão.",
      "DICA 4: É citado com um segundo nome nas listas de apóstolos, para evitar confusão.",
      "DICA 5: Também é chamado de Tadeu nas listas de apóstolos. — João 14:22.",
    ],
  },
  {
    id: "simao_zeloso",
    answer: "Simão, o Zeloso",
    hints: [
      "DICA 1: Carregava um apelido ligado a fortes convicções políticas de antes de seguir Jesus.",
      "DICA 2: Passou a conviver de perto com um ex-cobrador de impostos, algo improvável para seu grupo anterior.",
      "DICA 3: Foi escolhido logo depois de Jesus passar a noite toda em oração.",
      "DICA 4: Divide o primeiro nome com Pedro, mas é sempre citado com uma palavra extra.",
      "DICA 5: Foi um dos doze apóstolos escolhidos por Jesus. — Lucas 6:15.",
    ],
  },
  {
    id: "judas_iscariotes",
    answer: "Judas Iscariotes",
    hints: [
      "DICA 1: Cuidava da caixa de dinheiro do grupo, mas costumava desviar parte dela.",
      "DICA 2: Criticou um gasto com perfume caro, alegando se importar com os pobres.",
      "DICA 3: Procurou os inimigos de Jesus em segredo, oferecendo-se para entregá-lo.",
      "DICA 4: Identificou seu alvo com um gesto de afeto, num jardim à noite.",
      "DICA 5: Recebeu 30 moedas de prata para entregar Jesus. — Mateus 26:14, 15, 49.",
    ],
  },
  {
    id: "matias",
    answer: "Matias",
    hints: [
      "DICA 1: Acompanhava o grupo de Jesus desde o início, sem nunca ter sido um dos doze.",
      "DICA 2: Concorreu com outro discípulo para preencher uma vaga deixada por um traidor.",
      "DICA 3: A escolha entre os dois foi decidida lançando sortes.",
      "DICA 4: Precisava ter visto pessoalmente Jesus ressuscitado, como os outros apóstolos.",
      "DICA 5: Completou o número de doze apóstolos, no lugar do traidor. — Atos 1:23-26.",
    ],
  },
  {
    id: "nicodemos",
    answer: "Nicodemos",
    hints: [
      "DICA 1: Procurou Jesus escondido, à noite, talvez temendo ser visto por colegas.",
      "DICA 2: Ouviu uma comparação sobre o vento, que sopra sem ninguém saber de onde vem.",
      "DICA 3: Defendeu, sozinho, o direito de Jesus a um julgamento justo diante de outros líderes.",
      "DICA 4: Trouxe uma grande quantidade de especiarias para o sepultamento de Jesus.",
      "DICA 5: Era membro do tribunal religioso judaico e ajudou a preparar o corpo de Jesus. — João 19:39, 40.",
    ],
  },
  {
    id: "zaqueu",
    answer: "Zaqueu",
    hints: [
      "DICA 1: Enriquecia cobrando impostos do próprio povo para os romanos.",
      "DICA 2: Era baixo demais para ver por cima de uma multidão.",
      "DICA 3: Subiu numa árvore, sem se importar com o que os outros pensariam.",
      "DICA 4: Prometeu devolver quatro vezes mais a quem havia enganado.",
      "DICA 5: Era chefe dos cobradores de impostos em Jericó. — Lucas 19:4, 8.",
    ],
  },
  {
    id: "bartimeu",
    answer: "Bartimeu",
    hints: [
      "DICA 1: Vivia pedindo esmolas sentado à beira do caminho, perto de uma cidade movimentada.",
      "DICA 2: Foi mandado calar a boca justamente quando mais precisava gritar.",
      "DICA 3: Jogou fora a própria capa antes de correr até Jesus, ainda sem enxergar.",
      "DICA 4: Recebeu de volta algo que havia perdido, sem precisar de remédio nenhum.",
      "DICA 5: Teve a visão restaurada por Jesus perto de Jericó. — Marcos 10:46-52.",
    ],
  },
  {
    id: "jairo",
    answer: "Jairo",
    hints: [
      "DICA 1: Ocupava um cargo de responsabilidade numa sinagoga local.",
      "DICA 2: Caiu aos pés de Jesus implorando por causa de uma situação familiar desesperadora.",
      "DICA 3: Recebeu, no meio do caminho, a pior notícia possível sobre a própria filha.",
      "DICA 4: Foi orientado a apenas continuar tendo fé, apesar de tudo.",
      "DICA 5: Sua filha foi ressuscitada por Jesus. — Marcos 5:22, 23, 41, 42.",
    ],
  },
  {
    id: "marta",
    answer: "Marta",
    hints: [
      "DICA 1: Ficou atarefada com os preparativos enquanto outra pessoa da casa apenas ouvia Jesus.",
      "DICA 2: Reclamou com Jesus por não receber ajuda suficiente de uma parente.",
      "DICA 3: Disse a Jesus que, se ele tivesse chegado antes, seu irmão não teria morrido.",
      "DICA 4: Avisou sobre o mau cheiro antes de uma pedra ser removida de um túmulo.",
      "DICA 5: Expressou fé em Jesus como o Cristo, depois da morte do próprio irmão. — João 11:21, 27, 39.",
    ],
  },
  {
    id: "maria_betania",
    answer: "Maria",
    hints: [
      "DICA 1: Preferia se sentar ouvindo Jesus do que ajudar nos afazeres domésticos.",
      "DICA 2: Uma parenta achava que ela deveria estar fazendo outra coisa naquele momento.",
      "DICA 3: Chorou tanto diante de Jesus que ele mesmo se comoveu.",
      "DICA 4: Derramou um perfume tão caro que valia quase um ano de salário.",
      "DICA 5: Era irmã de Lázaro, de Betânia, o homem ressuscitado por Jesus. — João 11:1, 2; 12:3.",
    ],
  },
  {
    id: "lazaro",
    answer: "Lázaro",
    hints: [
      "DICA 1: Ficou doente numa pequena aldeia perto de Jerusalém.",
      "DICA 2: Jesus esperou dois dias antes de ir visitá-lo, mesmo sabendo da doença.",
      "DICA 3: Já estava no túmulo havia quatro dias quando Jesus finalmente chegou.",
      "DICA 4: Saiu andando ainda enrolado em faixas de sepultamento, diante de todos.",
      "DICA 5: Foi ressuscitado por Jesus diante de muitas testemunhas. — João 11:39, 43, 44.",
    ],
  },
  {
    id: "maria_madalena",
    answer: "Maria Madalena",
    hints: [
      "DICA 1: Havia sido libertada de uma condição espiritual grave, envolvendo sete demônios.",
      "DICA 2: Ajudava a sustentar o ministério de Jesus com seus próprios recursos.",
      "DICA 3: Ficou perto até o fim, quando a maioria dos discípulos já havia fugido.",
      "DICA 4: Chorava sozinha perto de um túmulo vazio quando ouviu seu nome sendo chamado.",
      "DICA 5: Foi uma das primeiras a ver Jesus ressuscitado. — João 20:11, 16, 18.",
    ],
  },
  {
    id: "pilatos",
    answer: "Pilatos",
    hints: [
      "DICA 1: Representava o poder de Roma numa região conhecida por revoltas frequentes.",
      "DICA 2: Sua própria esposa o alertou por causa de um sonho perturbador.",
      "DICA 3: Perguntou, sem esperar resposta, o que afinal era a verdade.",
      "DICA 4: Lavou as próprias mãos diante da multidão, tentando se livrar da culpa.",
      "DICA 5: Autorizou a execução de Jesus mesmo sem encontrar culpa nele. — João 19:4, 6.",
    ],
  },
  {
    id: "barrabas",
    answer: "Barrabás",
    hints: [
      "DICA 1: Estava preso por participar de uma revolta violenta que causou mortes.",
      "DICA 2: Uma multidão precisou escolher entre libertá-lo ou libertar outra pessoa naquele dia.",
      "DICA 3: Seu nome foi gritado repetidas vezes por quem pedia sua soltura.",
      "DICA 4: Saiu livre, apesar dos crimes graves, no lugar de um homem inocente.",
      "DICA 5: Foi solto no lugar de Jesus durante a festa da Páscoa. — Marcos 15:7, 11, 15.",
    ],
  },
  {
    id: "caifas",
    answer: "Caifás",
    hints: [
      "DICA 1: Ocupava, naquele ano específico, o cargo religioso mais alto entre os judeus.",
      "DICA 2: Presidiu uma reunião de madrugada convocada às pressas contra um acusado.",
      "DICA 3: Rasgou as próprias vestes ao ouvir a resposta que considerou blasfêmia.",
      "DICA 4: Já havia dito antes que seria conveniente uma só pessoa morrer pelo povo inteiro.",
      "DICA 5: Era sumo sacerdote e presidiu o julgamento de Jesus. — João 11:49, 50; 18:24.",
    ],
  },
  {
    id: "anas",
    answer: "Anás",
    hints: [
      "DICA 1: Já havia ocupado, no passado, o cargo religioso mais alto entre os judeus.",
      "DICA 2: Continuava influente mesmo depois de não exercer mais o cargo oficialmente.",
      "DICA 3: Era parente por casamento de outra autoridade religiosa da mesma época.",
      "DICA 4: Foi o primeiro a interrogar Jesus na noite de sua prisão.",
      "DICA 5: Era sogro de Caifás. — João 18:13.",
    ],
  },
  {
    id: "herodes_antipas",
    answer: "Herodes Antipas",
    hints: [
      "DICA 1: Governava a Galileia sob autorização do Império Romano.",
      "DICA 2: Prendeu um pregador cujas palavras, ao mesmo tempo, o incomodavam e o fascinavam.",
      "DICA 3: Fez uma promessa impensada diante de convidados durante uma festa de aniversário.",
      "DICA 4: Zombou de Jesus, vestindo-o com roupas chamativas, antes de devolvê-lo a Pilatos.",
      "DICA 5: Ordenou a morte de João Batista. — Marcos 6:22, 27.",
    ],
  },
  {
    id: "jose_arimateia",
    answer: "José de Arimateia",
    hints: [
      "DICA 1: Era membro do mesmo tribunal que havia condenado Jesus, mas discordava da decisão.",
      "DICA 2: Vivia esperando, em segredo, pelo estabelecimento do Reino de Deus.",
      "DICA 3: Reuniu coragem para pedir pessoalmente o corpo de Jesus ao governador romano.",
      "DICA 4: Ofereceu um túmulo novo, cavado na rocha, onde ninguém ainda havia sido sepultado.",
      "DICA 5: Cuidou do sepultamento de Jesus. — Marcos 15:43, 46.",
    ],
  },
  {
    id: "simao_cireneu",
    answer: "Simão Cireneu",
    hints: [
      "DICA 1: Vinha do norte da África e apenas passava por Jerusalém naquele momento.",
      "DICA 2: Estava chegando do campo, sem imaginar o que aconteceria em seguida.",
      "DICA 3: Foi parado por soldados no meio da rua, sem escolha própria.",
      "DICA 4: Carregou nas costas um peso que originalmente não era seu.",
      "DICA 5: Foi forçado a carregar a estaca de tortura de Jesus. — Lucas 23:26.",
    ],
  },
  {
    id: "estevao",
    answer: "Estêvão",
    hints: [
      "DICA 1: Foi escolhido para cuidar da distribuição diária de alimento entre viúvas.",
      "DICA 2: Discursou longamente diante de um tribunal hostil, repassando a história de Israel.",
      "DICA 3: Olhou para o céu e descreveu o que via, momentos antes de ser atacado.",
      "DICA 4: Pediu perdão para os próprios agressores enquanto era apedrejado até a morte.",
      "DICA 5: Foi o primeiro mártir cristão registrado na Bíblia. — Atos 7:59, 60.",
    ],
  },
  {
    id: "barnabe",
    answer: "Barnabé",
    hints: [
      "DICA 1: Vendeu um campo próprio e entregou o valor para ajudar os necessitados.",
      "DICA 2: Foi quem apresentou um ex-perseguidor cristão aos apóstolos, ainda desconfiados dele.",
      "DICA 3: Recebeu um apelido que combinava com seu jeito encorajador de ser.",
      "DICA 4: Discordou de um companheiro de viagem sobre levar um jovem assistente, e cada um seguiu para um lado diferente.",
      "DICA 5: Acompanhou Paulo em sua primeira viagem missionária. — Atos 4:36, 37; 15:39.",
    ],
  },
  {
    id: "paulo",
    answer: "Paulo",
    hints: [
      "DICA 1: Guardava as roupas de quem apedrejava o primeiro mártir cristão.",
      "DICA 2: Foi derrubado por uma luz forte numa estrada, ficando cego por três dias.",
      "DICA 3: Sofreu naufrágios, açoites e prisões em nome da mensagem que antes perseguia.",
      "DICA 4: Escreveu cartas de dentro de celas, endereçadas a congregações de várias cidades.",
      "DICA 5: Tornou-se apóstolo para as nações depois de perseguir os cristãos. — Atos 9:3, 4, 15.",
    ],
  },
  {
    id: "ananias_damasco",
    answer: "Ananias",
    hints: [
      "DICA 1: Recebeu uma instrução que, a princípio, o deixou hesitante e com medo.",
      "DICA 2: Precisava ajudar justamente o homem mais temido pelos cristãos daquela cidade.",
      "DICA 3: Obedeceu apesar do receio, encontrando o homem numa rua chamada Direita.",
      "DICA 4: Algo como escamas caiu dos olhos de quem ele tocou, restaurando sua visão.",
      "DICA 5: Ajudou o futuro apóstolo Paulo logo depois de sua conversão. — Atos 9:11, 17, 18.",
    ],
  },
  {
    id: "cornelio",
    answer: "Cornélio",
    hints: [
      "DICA 1: Comandava soldados romanos, mas era conhecido por sua generosidade com os pobres.",
      "DICA 2: Recebeu a visita de um anjo bem no meio de uma tarde de oração.",
      "DICA 3: Enviou mensageiros a outra cidade em busca de um apóstolo específico.",
      "DICA 4: Presenciou o espírito santo ser derramado sobre pessoas que nem eram judias.",
      "DICA 5: Tornou-se um dos primeiros gentios a se tornar cristão. — Atos 10:3, 4, 44, 45.",
    ],
  },
  {
    id: "dorcas",
    answer: "Dorcas",
    hints: [
      "DICA 1: Costurava roupas para viúvas e pessoas necessitadas de sua cidade.",
      "DICA 2: Sua morte deixou um grupo de viúvas visivelmente triste.",
      "DICA 3: Um apóstolo foi chamado com urgência de outra cidade para vê-la.",
      "DICA 4: As mesmas roupas que ela costurava foram mostradas como prova de sua bondade.",
      "DICA 5: Foi trazida de volta à vida por Pedro. — Atos 9:39-41.",
    ],
  },
  {
    id: "lidia",
    answer: "Lídia",
    hints: [
      "DICA 1: Vendia um tecido de cor roxa, item de alto valor na época.",
      "DICA 2: Estava reunida com outras mulheres à beira de um rio, num dia de oração.",
      "DICA 3: Jeová abriu seu coração enquanto ela simplesmente escutava uma pregação.",
      "DICA 4: Insistiu para que missionários ficassem hospedados em sua casa.",
      "DICA 5: Foi uma das primeiras pessoas batizadas na Europa. — Atos 16:14, 15.",
    ],
  },
  {
    id: "priscila",
    answer: "Priscila",
    hints: [
      "DICA 1: Precisou deixar Roma por causa de uma expulsão geral de judeus.",
      "DICA 2: Trabalhava fazendo tendas, ao lado do próprio marido.",
      "DICA 3: Chamou de lado um pregador instruído para explicar melhor certos detalhes da fé.",
      "DICA 4: Arriscou o próprio pescoço por causa de Paulo, segundo ele mesmo relatou.",
      "DICA 5: Era esposa de Áquila e ajudou Apolo a entender a verdade com mais exatidão. — Atos 18:26.",
    ],
  },
  {
    id: "aquila",
    answer: "Áquila",
    hints: [
      "DICA 1: Nasceu numa região que hoje corresponde à Turquia moderna.",
      "DICA 2: Precisou se mudar de Roma por uma ordem imperial contra seu povo.",
      "DICA 3: Compartilhava a mesma profissão manual de um apóstolo bem conhecido.",
      "DICA 4: Abriu, com a esposa, a própria casa para reuniões de uma congregação.",
      "DICA 5: Era marido de Priscila. — Atos 18:2, 3.",
    ],
  },
  {
    id: "apolo",
    answer: "Apolo",
    hints: [
      "DICA 1: Vinha de uma cidade egípcia famosa por sua enorme biblioteca antiga.",
      "DICA 2: Falava com fogo e entusiasmo, mesmo conhecendo só parte da verdade cristã.",
      "DICA 3: Um casal o chamou de lado para explicar com mais exatidão o que faltava.",
      "DICA 4: Foi encorajado por irmãos a viajar e ajudar uma congregação estrangeira.",
      "DICA 5: Tornou-se um poderoso pregador cristão no primeiro século. — Atos 18:24-26.",
    ],
  },
  {
    id: "timoteo",
    answer: "Timóteo",
    hints: [
      "DICA 1: Aprendeu as Escrituras desde criança, com a mãe e a avó.",
      "DICA 2: Era mais jovem do que muitos que servia ao seu lado.",
      "DICA 3: Recebeu um cuidado especial antes de uma viagem, por causa de sua ascendência mista.",
      "DICA 4: Foi incentivado a não deixar ninguém desprezá-lo por ser jovem.",
      "DICA 5: Tornou-se um dos colaboradores mais próximos de Paulo. — Atos 16:1-3.",
    ],
  },
  {
    id: "eunice",
    answer: "Eunice",
    hints: [
      "DICA 1: Era judia, mas casada com um homem de outra nacionalidade.",
      "DICA 2: Ensinou as Escrituras com dedicação a uma criança desde muito pequena.",
      "DICA 3: Foi elogiada por sua fé sincera numa carta escrita ao próprio filho, já adulto.",
      "DICA 4: Sua influência ajudou a formar um dos colaboradores mais próximos de Paulo.",
      "DICA 5: Era mãe de Timóteo. — 2 Timóteo 1:5.",
    ],
  },
  {
    id: "loide",
    answer: "Loide",
    hints: [
      "DICA 1: Sua fé serviu de exemplo para pelo menos duas gerações seguintes.",
      "DICA 2: É mencionada ao lado da própria filha numa carta pessoal e afetuosa.",
      "DICA 3: Ajudou a formar espiritualmente uma criança que se tornaria colaborador de Paulo.",
      "DICA 4: Nunca é citada sozinha nas Escrituras, sempre junto de outra parente.",
      "DICA 5: Era avó de Timóteo. — 2 Timóteo 1:5.",
    ],
  },
  {
    id: "silas",
    answer: "Silas",
    hints: [
      "DICA 1: Era considerado um dos homens de destaque entre os irmãos em Jerusalém.",
      "DICA 2: Substituiu um antigo companheiro de viagem missionária de Paulo.",
      "DICA 3: Foi espancado publicamente e jogado numa prisão numa cidade da Macedônia.",
      "DICA 4: Cantava à meia-noite, mesmo acorrentado, enquanto outros presos ouviam.",
      "DICA 5: Um terremoto abriu as portas da prisão onde estava com Paulo. — Atos 16:23, 25, 26.",
    ],
  },
  {
    id: "gamaliel",
    answer: "Gamaliel",
    hints: [
      "DICA 1: Era um mestre da Lei respeitado por todo o povo judeu.",
      "DICA 2: Aconselhou paciência quando o tribunal queria matar apóstolos presos.",
      "DICA 3: Lembrou de outros movimentos anteriores que haviam desaparecido sozinhos.",
      "DICA 4: Foi professor de um jovem fariseu que mais tarde se tornaria apóstolo cristão.",
      "DICA 5: Foi instrutor de Paulo. — Atos 5:34-39; 22:3.",
    ],
  },
  {
    id: "sergio_paulo",
    answer: "Sérgio Paulo",
    hints: [
      "DICA 1: Governava uma ilha do Mediterrâneo em nome do Império Romano.",
      "DICA 2: Tinha um conselheiro pessoal que se opunha à pregação cristã que ele queria ouvir.",
      "DICA 3: Presenciou esse conselheiro ficar cego na própria frente.",
      "DICA 4: Ficou impressionado com o poder por trás do ensino que acabara de testemunhar.",
      "DICA 5: Tornou-se crente depois de ouvir Barnabé e Paulo. — Atos 13:8-12.",
    ],
  },
  {
    id: "crispo",
    answer: "Crispo",
    hints: [
      "DICA 1: Ocupava uma posição de destaque numa sinagoga de Corinto.",
      "DICA 2: Sua decisão de aceitar a fé cristã influenciou toda a própria casa.",
      "DICA 3: Foi um dos poucos que Paulo mesmo batizou naquela cidade.",
      "DICA 4: Sua conversão aconteceu logo depois que Paulo deixou de pregar na sinagoga local.",
      "DICA 5: Tornou-se discípulo em Corinto. — Atos 18:7, 8.",
    ],
  },
  {
    id: "sostenes",
    answer: "Sóstenes",
    hints: [
      "DICA 1: Também ocupava um cargo de liderança na mesma sinagoga de Corinto.",
      "DICA 2: Foi espancado por uma multidão bem em frente ao tribunal local.",
      "DICA 3: O próprio juiz do caso não deu importância nenhuma ao que aconteceu com ele.",
      "DICA 4: Mais tarde, aparece mencionado ao lado de Paulo numa saudação de carta.",
      "DICA 5: É citado por Paulo no início de uma carta aos coríntios. — Atos 18:17.",
    ],
  },
  {
    id: "galio",
    answer: "Gálio",
    hints: [
      "DICA 1: Exercia autoridade romana numa importante província do sul da Grécia.",
      "DICA 2: Precisou julgar uma acusação levantada contra um apóstolo por líderes religiosos locais.",
      "DICA 3: Considerou que o caso era sobre religião, e não sobre crime propriamente.",
      "DICA 4: Expulsou os acusadores do tribunal sem sequer ouvir a defesa do réu.",
      "DICA 5: Recusou-se a condenar Paulo em Corinto. — Atos 18:14, 15.",
    ],
  },
  {
    id: "agabo",
    answer: "Ágabo",
    hints: [
      "DICA 1: Anunciou, com antecedência, uma grande fome que se espalharia pelo império.",
      "DICA 2: Numa outra ocasião, amarrou as próprias mãos e pés com o cinto de outra pessoa.",
      "DICA 3: Fez isso para ilustrar o que aconteceria ao dono daquele cinto em Jerusalém.",
      "DICA 4: Sua profecia não impediu Paulo de seguir viagem mesmo assim.",
      "DICA 5: Foi um profeta cristão do primeiro século. — Atos 11:28; 21:10, 11.",
    ],
  },
  {
    id: "jasao",
    answer: "Jasão",
    hints: [
      "DICA 1: Abriu a própria casa em Tessalônica para hospedar missionários recém-chegados.",
      "DICA 2: Uma multidão enfurecida invadiu sua casa procurando por seus hóspedes.",
      "DICA 3: Foi arrastado, no lugar deles, diante das autoridades da cidade.",
      "DICA 4: Precisou pagar uma garantia em dinheiro só para ser liberado.",
      "DICA 5: Hospedou Paulo e Silas mesmo correndo risco pessoal. — Atos 17:5, 6, 9.",
    ],
  },
  {
    id: "tito",
    answer: "Tito",
    hints: [
      "DICA 1: Não era judeu de nascimento, mas se tornou cristão e colaborador próximo de Paulo.",
      "DICA 2: Foi levado a Jerusalém como exemplo de que gentios não precisavam ser circuncidados.",
      "DICA 3: Recebeu a missão de organizar congregações espalhadas por uma ilha conhecida por conflitos internos.",
      "DICA 4: Trouxe boas notícias que aliviaram profundamente a ansiedade de Paulo.",
      "DICA 5: Recebeu de Paulo instruções para deixar tudo em ordem em Creta. — 2 Coríntios 8:23.",
    ],
  },
  {
    id: "filemon",
    answer: "Filêmon",
    hints: [
      "DICA 1: Sua casa servia de ponto de encontro para uma congregação inteira.",
      "DICA 2: Um antigo escravo seu havia fugido, causando-lhe algum prejuízo.",
      "DICA 3: Recebeu, tempos depois, uma carta bem pessoal com um pedido delicado.",
      "DICA 4: Foi convidado a receber esse ex-escravo de volta como um irmão na fé.",
      "DICA 5: Recebeu de Paulo um apelo em favor de um escravo fugitivo chamado Onésimo. — carta pessoal de Paulo registrada nas Escrituras Gregas Cristãs.",
    ],
  },
  {
    id: "onesimo",
    answer: "Onésimo",
    hints: [
      "DICA 1: Fugiu do próprio dono, possivelmente levando algo que não era seu.",
      "DICA 2: Encontrou a fé cristã justamente enquanto o apóstolo Paulo estava preso.",
      "DICA 3: Tornou-se tão útil ao apóstolo que ele hesitava em mandá-lo de volta.",
      "DICA 4: Precisou voltar ao antigo dono, mas agora carregando uma carta de recomendação.",
      "DICA 5: Era o escravo fugitivo a favor de quem Paulo escreveu a Filêmon. — Filêmon 10, 15, 16.",
    ],
  },
  {
    id: "epafrodito",
    answer: "Epafrodito",
    hints: [
      "DICA 1: Foi enviado por uma congregação para entregar ajuda a um apóstolo preso.",
      "DICA 2: Ficou tão doente durante a missão que quase morreu longe de casa.",
      "DICA 3: Estava mais preocupado com a preocupação alheia do que com a própria saúde.",
      "DICA 4: Arriscou a própria vida só para completar aquele serviço.",
      "DICA 5: Levou ajuda de Filipos para Paulo. — Filipenses 2:25, 27, 30.",
    ],
  },
  {
    id: "tiquico",
    answer: "Tíquico",
    hints: [
      "DICA 1: Fazia parte do grupo que acompanhava Paulo levando ofertas entre congregações.",
      "DICA 2: Foi encarregado de entregar mais de uma carta inspirada a congregações diferentes.",
      "DICA 3: Levava, além das cartas, notícias pessoais e ânimo de parte de Paulo.",
      "DICA 4: Paulo confiava nele para representar seus próprios interesses quando estava ausente.",
      "DICA 5: Levou cartas de Paulo às congregações de Éfeso e Colossos. — Colossenses 4:7, 8.",
    ],
  },
  {
    id: "epafras",
    answer: "Epafras",
    hints: [
      "DICA 1: Ajudou a fundar uma congregação numa cidade que ele mesmo talvez nunca tenha visitado com Paulo.",
      "DICA 2: Chegou a ficar preso ao lado de Paulo por causa de sua atividade cristã.",
      "DICA 3: Vivia se esforçando em oração por três congregações vizinhas ao mesmo tempo.",
      "DICA 4: Trouxe boas notícias sobre o amor demonstrado por essas congregações.",
      "DICA 5: Foi um colaborador fiel de Paulo em Colossos. — Colossenses 1:7; 4:12, 13.",
    ],
  },
  {
    id: "aristarco",
    answer: "Aristarco",
    hints: [
      "DICA 1: Vinha de Tessalônica e viajava constantemente com Paulo.",
      "DICA 2: Foi arrastado por uma multidão furiosa durante um tumulto em Éfeso.",
      "DICA 3: Continuou ao lado de Paulo mesmo depois de tantos riscos assumidos.",
      "DICA 4: Chegou a ser descrito como companheiro de prisão do próprio apóstolo.",
      "DICA 5: Permaneceu leal a Paulo em viagens e dificuldades. — Atos 19:29; Colossenses 4:10.",
    ],
  },
  {
    id: "demas",
    answer: "Demas",
    hints: [
      "DICA 1: Chegou a ser citado, lado a lado, com colaboradores fiéis de Paulo.",
      "DICA 2: Seu nome aparece em pelo menos duas cartas diferentes escritas na prisão.",
      "DICA 3: Com o tempo, algo do mundo passou a atraí-lo mais do que o serviço cristão.",
      "DICA 4: Deixou Paulo sozinho justamente quando ele mais precisava de apoio.",
      "DICA 5: Abandonou Paulo por amar o presente sistema de coisas. — 2 Timóteo 4:10.",
    ],
  },
  {
    id: "lucas",
    answer: "Lucas",
    hints: [
      "DICA 1: Exercia a medicina antes, ou ao mesmo tempo, de acompanhar viagens missionárias.",
      "DICA 2: Escreveu com riqueza de detalhes históricos, incluindo governantes e datas precisas.",
      "DICA 3: Permaneceu ao lado de Paulo mesmo quando praticamente todos os outros o abandonaram.",
      "DICA 4: Registrou o crescimento da congregação cristã depois da ascensão de Jesus.",
      "DICA 5: Era descrito como o médico amado e companheiro fiel de Paulo. — Colossenses 4:14.",
    ],
  },
  {
    id: "marcos",
    answer: "Marcos",
    hints: [
      "DICA 1: Sua própria casa em Jerusalém servia de ponto de encontro para cristãos.",
      "DICA 2: Acompanhou missionários experientes ainda jovem, mas abandonou a viagem no meio do caminho.",
      "DICA 3: Isso gerou um desentendimento tão sério que dois amigos próximos se separaram por causa dele.",
      "DICA 4: Anos depois, foi chamado de volta por Paulo como alguém muito útil no serviço.",
      "DICA 5: Voltou a ser considerado valioso no ministério depois desse episódio. — Atos 15:37-39; 2 Timóteo 4:11.",
    ],
  },
  {
    id: "febe",
    answer: "Febe",
    hints: [
      "DICA 1: Servia numa congregação portuária próxima a Corinto.",
      "DICA 2: Ajudou muitos irmãos de forma prática, incluindo o próprio Paulo em algum momento.",
      "DICA 3: Foi encarregada de levar pessoalmente uma carta muito importante até Roma.",
      "DICA 4: Paulo pediu que ela fosse bem recebida e ajudada em qualquer coisa que precisasse lá.",
      "DICA 5: É mencionada logo no início da carta aos Romanos. — Romanos 16:1, 2.",
    ],
  },
  {
    id: "eli",
    answer: "Eli",
    hints: [
      "DICA 1: Ocupava dois cargos importantes ao mesmo tempo, num centro de adoração.",
      "DICA 2: Criou como se fosse próprio um menino entregue pela mãe ainda pequeno.",
      "DICA 3: Não corrigiu a tempo a má conduta dos próprios filhos, que também serviam ali.",
      "DICA 4: Caiu para trás e morreu ao ouvir que a arca sagrada tinha sido capturada.",
      "DICA 5: Foi quem criou o menino que se tornaria profeta e juiz de Israel. — 1 Samuel 4:18.",
    ],
  },
  {
    id: "abner",
    answer: "Abner",
    hints: [
      "DICA 1: Comandava as forças armadas de um rei que perdeu o favor de Jeová.",
      "DICA 2: Continuou apoiando a família desse rei mesmo depois da morte dele.",
      "DICA 3: Entrou em conflito direto com o comandante do exército rival.",
      "DICA 4: Foi morto de forma traiçoeira por vingança de sangue derramado antes.",
      "DICA 5: Era o general de Saul e, depois, de um filho dele. — 2 Samuel 3:27.",
    ],
  },
  {
    id: "mefiboset",
    answer: "Mefibosete",
    hints: [
      "DICA 1: Ficou aleijado das duas pernas ainda criança, numa fuga apressada.",
      "DICA 2: Era neto de um rei que perseguiu, por anos, o próprio pai de sua vítima.",
      "DICA 3: Foi procurado por um novo rei, anos depois, por causa de uma promessa antiga.",
      "DICA 4: Passou a comer sempre à mesa do rei, como se fosse um dos próprios filhos dele.",
      "DICA 5: Era filho de Jônatas e recebeu bondade de Davi por causa do pacto entre os dois. — 2 Samuel 9:13.",
    ],
  },
  {
    id: "mical",
    answer: "Mical",
    hints: [
      "DICA 1: Era filha de um rei que via o próprio genro com desconfiança.",
      "DICA 2: Ajudou o marido a escapar por uma janela, escondendo-o com um truque.",
      "DICA 3: Ficou casada com outro homem por um tempo, antes de voltar ao primeiro marido.",
      "DICA 4: Criticou o marido por dançar de forma exagerada diante do povo.",
      "DICA 5: Era esposa de Davi e filha de Saul. — 2 Samuel 6:16.",
    ],
  },
  {
    id: "jeu",
    answer: "Jeú",
    hints: [
      "DICA 1: Foi ungido em segredo, dentro de uma casa, por ordem de um profeta.",
      "DICA 2: Era conhecido por dirigir carros de guerra de forma muito agressiva.",
      "DICA 3: Matou dois reis no mesmo dia, cumprindo um julgamento anunciado antes.",
      "DICA 4: Mandou jogar uma rainha de uma janela e ela foi pisoteada por cavalos.",
      "DICA 5: Eliminou a casa de Acabe e acabou com a adoração de Baal em Israel. — 2 Reis 9:33.",
    ],
  },
  {
    id: "joas_rei",
    answer: "Joás",
    hints: [
      "DICA 1: Foi escondido dentro do templo enquanto uma parente tentava eliminar toda a família real.",
      "DICA 2: Passou seis anos vivendo em segredo antes de ser coroado.",
      "DICA 3: Um sacerdote corajoso organizou sua apresentação surpresa ao povo.",
      "DICA 4: Reparou o templo enquanto seguia os conselhos desse mesmo sacerdote fiel.",
      "DICA 5: Foi coroado ainda criança depois de escapar de Atalia. — 2 Reis 11:21.",
    ],
  },
  {
    id: "zedequias",
    answer: "Zedequias",
    hints: [
      "DICA 1: Foi colocado no trono por um rei estrangeiro que dominava sua nação.",
      "DICA 2: Prometeu lealdade a esse rei, mas depois se rebelou contra ele.",
      "DICA 3: Tentou fugir da cidade sitiada durante a noite, sem sucesso.",
      "DICA 4: Viu os próprios filhos serem mortos antes de ficar cego.",
      "DICA 5: Foi o último rei de Judá antes da destruição de Jerusalém. — 2 Reis 25:7.",
    ],
  },
  {
    id: "nabote",
    answer: "Nabote",
    hints: [
      "DICA 1: Possuía um pedaço de terra que pertencia à sua família havia gerações.",
      "DICA 2: Recusou-se a vender essa terra, mesmo recebendo uma oferta boa do rei.",
      "DICA 3: Foi acusado por falsas testemunhas de um crime que não cometeu.",
      "DICA 4: Foi apedrejado até a morte por causa de um esquema armado pela rainha.",
      "DICA 5: Sua vinha foi tomada por Acabe depois de sua morte injusta. — 1 Reis 21:19.",
    ],
  },
  {
    id: "jocabede",
    answer: "Jocabede",
    hints: [
      "DICA 1: Escondeu o próprio filho recém-nascido por três meses, com muito medo.",
      "DICA 2: Colocou o bebê num cesto e o deixou boiando entre os juncos de um rio.",
      "DICA 3: Foi chamada, sem que soubessem quem ela era, para amamentar o próprio filho.",
      "DICA 4: Recebeu até um pagamento da própria filha adotiva de Faraó por esse cuidado.",
      "DICA 5: Foi mãe de Moisés, Arão e Miriã. — Êxodo 2:9, 10.",
    ],
  },
  {
    id: "jetro",
    answer: "Jetro",
    hints: [
      "DICA 1: Era sacerdote numa terra fora do Egito.",
      "DICA 2: Recebeu em sua casa um fugitivo que havia acabado de matar um homem.",
      "DICA 3: Deu a esse homem uma das próprias filhas em casamento.",
      "DICA 4: Deu um conselho sábio sobre dividir responsabilidades entre juízes menores.",
      "DICA 5: Era sogro de Moisés. — Êxodo 18:24.",
    ],
  },
  {
    id: "aca",
    answer: "Acã",
    hints: [
      "DICA 1: Pertencia ao povo que havia acabado de conquistar uma cidade murada.",
      "DICA 2: Guardou, escondido debaixo da própria tenda, o que deveria ser destruído.",
      "DICA 3: Por causa disso, Israel foi derrotado numa batalha que deveria ser fácil.",
      "DICA 4: Foi descoberto por meio de sortes, tribo por tribo, até chegar à família dele.",
      "DICA 5: Sua desobediência levou à derrota inicial de Israel em Ai. — Josué 7:20, 21.",
    ],
  },
  {
    id: "eude",
    answer: "Eúde",
    hints: [
      "DICA 1: Tinha uma característica física pouco comum, usada a seu favor.",
      "DICA 2: Foi enviado para entregar um tributo a um rei estrangeiro muito gordo.",
      "DICA 3: Escondeu uma espada na perna direita, onde ninguém desconfiaria.",
      "DICA 4: Disse ter uma mensagem secreta de Deus para conseguir ficar a sós com o rei.",
      "DICA 5: Libertou Israel matando o rei opressor Eglom, de Moabe. — Juízes 3:21.",
    ],
  },
  {
    id: "aitofel",
    answer: "Aitofel",
    hints: [
      "DICA 1: Era conhecido por dar conselhos tão bons que pareciam vir do próprio Deus.",
      "DICA 2: Trocou de lado numa disputa entre um rei e o próprio filho dele.",
      "DICA 3: Deu um conselho militar que, dessa vez, não foi seguido.",
      "DICA 4: Ao ver seu conselho rejeitado, foi para casa e tirou a própria vida.",
      "DICA 5: Era conselheiro de Davi e depois se juntou à rebelião de Absalão. — 2 Samuel 17:23.",
    ],
  },
  {
    id: "sunamita",
    answer: "A sunamita",
    hints: [
      "DICA 1: Preparou um quarto especial na própria casa para hospedar um viajante frequente.",
      "DICA 2: Recebeu a promessa de um filho, mesmo tendo um marido já idoso.",
      "DICA 3: Esse filho morreu ainda pequeno, de uma dor de cabeça repentina no campo.",
      "DICA 4: Correu para buscar ajuda sem contar a ninguém o que realmente havia acontecido.",
      "DICA 5: Teve o filho ressuscitado por Eliseu. — 2 Reis 4:36, 37.",
    ],
  },
  {
    id: "geazi",
    answer: "Geazi",
    hints: [
      "DICA 1: Trabalhava de perto para um profeta muito respeitado.",
      "DICA 2: Correu atrás de um estrangeiro recém-curado para pedir algo em segredo.",
      "DICA 3: Mentiu sobre a origem do que havia recebido daquele estrangeiro.",
      "DICA 4: A mesma doença de pele que atingia esse estrangeiro passou a atingi-lo.",
      "DICA 5: Era servo de Eliseu e foi castigado por sua ganância com Naamã. — 2 Reis 5:27.",
    ],
  },
  {
    id: "viuva_sarepta",
    answer: "A viúva de Sarepta",
    hints: [
      "DICA 1: Vivia fora de Israel, numa região que sofria a mesma seca.",
      "DICA 2: Estava preparando a última refeição para si e para o próprio filho quando foi abordada.",
      "DICA 3: Sua farinha e seu óleo não acabaram enquanto durou aquela seca.",
      "DICA 4: Seu filho morreu tempos depois e foi trazido de volta à vida.",
      "DICA 5: Hospedou e sustentou Elias durante a seca em Israel. — 1 Reis 17:15, 16.",
    ],
  },
  {
    id: "dina",
    answer: "Diná",
    hints: [
      "DICA 1: Era a única filha mulher mencionada entre os doze irmãos de sua família.",
      "DICA 2: Saiu para visitar as moças de uma região vizinha.",
      "DICA 3: Foi desonrada por um jovem local, filho do governante da cidade.",
      "DICA 4: Dois de seus irmãos se vingaram atacando a cidade inteira por causa disso.",
      "DICA 5: Era filha de Jacó e Lia. — Gênesis 34:25, 26.",
    ],
  },
  {
    id: "herodes_grande",
    answer: "Herodes, o Grande",
    hints: [
      "DICA 1: Governava a Judeia sob autorização romana quando um rei ainda maior nasceu.",
      "DICA 2: Recebeu a visita de astrólogos vindos do oriente, procurando um recém-nascido.",
      "DICA 3: Fingiu querer adorar essa criança, mas na verdade planejava eliminá-la.",
      "DICA 4: Mandou matar todos os meninos pequenos de uma cidade, por não encontrar quem procurava.",
      "DICA 5: Ordenou a matança dos meninos de Belém pouco depois do nascimento de Jesus. — Mateus 2:16.",
    ],
  },
  {
    id: "herodes_agripa_1",
    answer: "Herodes Agripa I",
    hints: [
      "DICA 1: Era neto do rei que tinha mandado matar crianças em Belém.",
      "DICA 2: Mandou executar à espada um apóstolo bem próximo de Jesus.",
      "DICA 3: Prendeu outro apóstolo depois disso, agradando líderes religiosos.",
      "DICA 4: Foi ferido por um anjo diante de uma multidão que o chamava de deus.",
      "DICA 5: Foi comido por vermes e morreu por não dar a glória a Jeová. — Atos 12:23.",
    ],
  },
  {
    id: "simao_mago",
    answer: "Simão, o Mago",
    hints: [
      "DICA 1: Praticava artes que impressionavam bastante o povo de sua cidade.",
      "DICA 2: Chegou a se dizer alguém importante, e as pessoas o chamavam de grande poder.",
      "DICA 3: Acreditou na mensagem cristã e foi batizado, junto com muitos outros.",
      "DICA 4: Ofereceu dinheiro para comprar a capacidade de transmitir o espírito santo.",
      "DICA 5: Foi repreendido por um apóstolo por tentar comprar um dom espiritual. — Atos 8:18-20.",
    ],
  },
  {
    id: "felix",
    answer: "Félix",
    hints: [
      "DICA 1: Governava uma província romana onde um apóstolo foi levado preso.",
      "DICA 2: Ouviu esse apóstolo falar sobre justiça, autocontrole e o juízo vindouro.",
      "DICA 3: Ficou com medo ao ouvir isso e mandou o preso embora por um tempo.",
      "DICA 4: Manteve o apóstolo preso por dois anos, esperando um suborno que nunca veio.",
      "DICA 5: Era governador romano quando Paulo foi levado a julgamento. — Atos 24:25-27.",
    ],
  },
  {
    id: "festo",
    answer: "Festo",
    hints: [
      "DICA 1: Assumiu o cargo de um governador romano anterior.",
      "DICA 2: Recebeu um pedido dos líderes judeus para julgar de novo um preso famoso.",
      "DICA 3: Ouviu esse preso apelar diretamente ao imperador romano.",
      "DICA 4: Chamou o próprio discurso do preso de loucura, por causa de tanto estudo.",
      "DICA 5: Era governador romano quando Paulo apelou a César. — Atos 25:12; 26:24.",
    ],
  },
  {
    id: "agripa_2",
    answer: "Agripa II",
    hints: [
      "DICA 1: Era o último de uma linhagem de reis que governou parte da região.",
      "DICA 2: Foi convidado por um governador romano para ouvir a defesa de um preso.",
      "DICA 3: Disse que quase tinha sido convencido a se tornar cristão.",
      "DICA 4: Concordou que o preso poderia ter sido solto, se não tivesse apelado a César.",
      "DICA 5: Ouviu a defesa de Paulo ao lado do governador Festo. — Atos 26:28, 32.",
    ],
  },
  {
    id: "filipe_evangelista",
    answer: "Filipe, o evangelista",
    hints: [
      "DICA 1: Foi escolhido para ajudar na distribuição de alimento entre viúvas em Jerusalém.",
      "DICA 2: Pregou com sucesso numa cidade da Samaria, cheia de milagres.",
      "DICA 3: Foi guiado a ir a uma estrada deserta para encontrar um único viajante.",
      "DICA 4: Explicou as Escrituras a um estrangeiro importante lendo um carro puxado por animais.",
      "DICA 5: Batizou um oficial etíope que voltava de Jerusalém. — Atos 8:35, 38.",
    ],
  },
  {
    id: "eunuco_etiope",
    answer: "O eunuco etíope",
    hints: [
      "DICA 1: Trabalhava cuidando de todo o tesouro de uma rainha estrangeira.",
      "DICA 2: Tinha ido a Jerusalém adorar e voltava lendo um rolo em seu carro.",
      "DICA 3: Não entendia bem o que lia até alguém se aproximar e explicar.",
      "DICA 4: Pediu para parar o carro assim que viu água ao lado da estrada.",
      "DICA 5: Foi batizado por Filipe, o evangelista, depois de entender a profecia de Isaías. — Atos 8:36, 38.",
    ],
  },
  {
    id: "eutico",
    answer: "Êutico",
    hints: [
      "DICA 1: Participava de uma reunião cristã que se estendeu até bem tarde da noite.",
      "DICA 2: Estava sentado numa janela alta enquanto o discurso continuava.",
      "DICA 3: O sono foi mais forte do que ele conseguiu resistir.",
      "DICA 4: Caiu do terceiro andar durante a reunião, diante de todos.",
      "DICA 5: Foi reanimado por Paulo depois de cair de uma janela. — Atos 20:9, 10.",
    ],
  },
  {
    id: "cleopas",
    answer: "Cleopas",
    hints: [
      "DICA 1: Caminhava triste por uma estrada, conversando sobre acontecimentos recentes e chocantes.",
      "DICA 2: Um estranho se juntou a ele e ao companheiro, sem que soubessem quem era.",
      "DICA 3: Contou a esse estranho, sem imaginar quem estava ouvindo, sobre a morte de alguém.",
      "DICA 4: Convidou o estranho para ficar e comer, e só então reconheceu quem era.",
      "DICA 5: Reconheceu Jesus ressuscitado ao partir o pão, na estrada de Emaús. — Lucas 24:30, 31.",
    ],
  },
  {
    id: "ananias_safira",
    answer: "Ananias e Safira",
    hints: [
      "DICA 1: Eram um casal cristão que vendeu uma propriedade para ajudar os irmãos.",
      "DICA 2: Combinaram entre si guardar parte do dinheiro em segredo.",
      "DICA 3: Entregaram apenas uma parte, mas disseram que era o valor total da venda.",
      "DICA 4: Cada um, separadamente, caiu morto ao ser confrontado sobre a mentira.",
      "DICA 5: Morreram por mentir ao espírito santo sobre uma doação. — Atos 5:5, 10.",
    ],
  },
  {
    id: "viuva_naim",
    answer: "A viúva de Naim",
    hints: [
      "DICA 1: Já havia perdido o marido antes de enfrentar uma perda ainda maior.",
      "DICA 2: Caminhava atrás de um caixão, seguida por uma multidão de sua cidade.",
      "DICA 3: Um estranho, ao vê-la chorar, sentiu profunda compaixão por ela.",
      "DICA 4: Esse estranho tocou o caixão, e quem estava ali dentro se sentou e começou a falar.",
      "DICA 5: Teve o único filho ressuscitado por Jesus, à porta da cidade. — Lucas 7:14, 15.",
    ],
  },
  {
    id: "josafa",
    answer: "Josafá",
    hints: [
      "DICA 1: Fortaleceu seu reino e mandou instrutores ensinarem a Lei pelo território.",
      "DICA 2: Fez uma aliança por casamento com um reino vizinho conhecido pela idolatria.",
      "DICA 3: Foi a uma batalha ao lado desse aliado, apesar de um profeta avisar contra isso.",
      "DICA 4: Colocou cantores à frente do exército numa batalha decisiva, confiando só em Jeová.",
      "DICA 5: Era rei de Judá e venceu sem lutar, confiando em Jeová. — 2 Crônicas 20:21, 22.",
    ],
  },
  {
    id: "otoniel",
    answer: "Otoniel",
    hints: [
      "DICA 1: Conquistou uma cidade e, por isso, ganhou o direito de se casar com uma prima.",
      "DICA 2: Israel viveu sob domínio estrangeiro por oito anos antes de ele agir.",
      "DICA 3: O espírito de Jeová veio sobre ele antes de uma grande batalha.",
      "DICA 4: Trouxe paz para a terra por 40 anos depois de vencer o opressor.",
      "DICA 5: Foi o primeiro juiz levantado por Jeová para livrar Israel. — Juízes 3:9-11.",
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
const soundToggleBtn = $("soundToggleBtn");
const progressLabel = $("progressLabel");

function getInitialState() {
  return {
    screen: "setup",
    target: 500,
    participants: [],
    currentQuestion: null,
    currentSegment: null,
    revealedHints: 0,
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

/* ==========================================================================
   PERSISTÊNCIA (com proteção contra falhas de localStorage: modo anônimo,
   navegadores antigos, ou armazenamento cheio não devem quebrar o jogo).
   ========================================================================== */
function safeGetItem(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function safeRemoveItem(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Nada a fazer: se não foi possível gravar, também não há o que remover.
  }
}

function saveGame() {
  if (state.screen === "game" || state.participants.length > 0) {
    safeSetItem(STORAGE_KEY, JSON.stringify(state));
  }
}

function loadGame() {
  const saved = safeGetItem(STORAGE_KEY);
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
    safeRemoveItem(STORAGE_KEY);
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
    roundStatus: savedState.winner
      ? "finished"
      : savedState.roundStatus || "idle",
  };
}

function clearSave() {
  safeRemoveItem(STORAGE_KEY);
}

/* ==========================================================================
   PERSONAGENS JÁ USADOS (separado do estado da partida de propósito).
   Isso é o que garante que os personagens NUNCA se repitam entre partidas
   diferentes — só quando os 200 já tiverem aparecido é que o ciclo reinicia.
   ========================================================================== */
function loadUsedCharacters() {
  const raw = safeGetItem(USED_CHARACTERS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsedCharacters(ids) {
  safeSetItem(USED_CHARACTERS_KEY, JSON.stringify(ids));
}

function markCharacterUsed(id) {
  const used = loadUsedCharacters();
  if (!used.includes(id)) {
    used.push(id);
    saveUsedCharacters(used);
  }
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
  renderProgress();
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

function renderProgress() {
  if (!progressLabel) return;
  const used = loadUsedCharacters().length;
  const total = QUESTION_BANK.length;
  progressLabel.textContent = `${used}/${total} personagens revelados no ciclo`;
}

function renderSetupParticipants() {
  participantsSetupList.innerHTML = "";

  state.participants.forEach((participant, index) => {
    const item = document.createElement("div");
    item.className = "setup-person";
    item.innerHTML = `
      <strong>${index + 1}. ${escapeHtml(participant.name)}</strong>
      <button class="remove-btn" type="button" aria-label="Remover ${escapeHtml(participant.name)}">remover</button>
    `;

    item.querySelector("button").addEventListener("click", () => {
      state.participants = state.participants.filter(
        (p) => p.id !== participant.id,
      );
      SoundSystem.playClick();
      renderAll();
    });

    participantsSetupList.appendChild(item);
  });
}

/* ==========================================================================
   ROLETA
   Correção importante: os rótulos de texto ("Transferir Tesouro" e
   "Recuperar Tesouro Perdido") não recebem mais tamanho/largura fixos em
   pixels via JavaScript. Antes isso ignorava todo o CSS responsivo e fazia
   esses dois rótulos ficarem do mesmo tamanho absoluto em qualquer tela —
   gigantes e cortando uns aos outros no celular, e pequenos demais
   perto da roleta grande na TV. Agora tudo é controlado só pelo CSS
   (classes .wheel-number / .wheel-text com clamp()), que já escala
   corretamente para qualquer tamanho de tela.
   ========================================================================== */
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
    label.className =
      item.type === "points" ? "wheel-label wheel-number" : "wheel-label wheel-text";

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
                  <strong>${escapeHtml(state.lastRevealedAnswer)}</strong>
                 </div>`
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

  if (name.length > 30) {
    showMessage("Use um nome com até 30 caracteres.");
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
  SoundSystem.playClick();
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
  wheel.classList.add("spinning");
  wheel.style.transition = "transform 3.8s cubic-bezier(.12,.78,.08,1)";
  wheel.style.transform = `rotate(${currentRotation}deg)`;
  state.message = "A roleta está girando...";
  renderRoundInfo();

  SoundSystem.playSpin(3800);

  setTimeout(() => {
    spinning = false;
    wheel.classList.remove("spinning");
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
    SoundSystem.playHint();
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
  SoundSystem.playHint();
  renderAll();
}

/* ==========================================================================
   Sorteio de personagem: agora consulta a lista PERSISTENTE de personagens
   já usados (localStorage), não mais uma lista que era zerada a cada
   "Novo Jogo". Isso é o que garante que os 200 personagens só se repetem
   depois que TODOS já apareceram, mesmo em partidas diferentes.
   ========================================================================== */
function pickQuestion() {
  const used = loadUsedCharacters();

  let available = QUESTION_BANK.filter(
    (q) => !used.includes(q.id) && q.id !== state.lastQuestionId,
  );

  if (available.length === 0) {
    // Ciclo completo: todos os personagens já apareceram ao menos uma vez.
    // Reinicia a lista de usados e recomeça um novo ciclo.
    saveUsedCharacters([]);
    state.message = "✨ Todos os personagens já apareceram! Um novo ciclo começou.";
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
  SoundSystem.playHint();
  renderAll();
}

function revealAnswer() {
  if (state.currentQuestion) {
    state.lastRevealedAnswer = state.currentQuestion.answer;
    state.answerVisibleAfterRound = true;
    state.message = `Resposta: ${state.currentQuestion.answer}`;
    SoundSystem.playReveal();
    renderAll();
    return;
  }

  if (state.lastRevealedAnswer) {
    state.answerVisibleAfterRound = true;
    state.message = `Resposta: ${state.lastRevealedAnswer}`;
    SoundSystem.playReveal();
    renderAll();
    return;
  }
}

function repeatedQuestion() {
  if (!state.currentSegment) return;

  const used = loadUsedCharacters();
  const oldId = state.currentQuestion ? state.currentQuestion.id : null;

  let available = QUESTION_BANK.filter(
    (q) => q.id !== oldId && q.id !== state.lastQuestionId && !used.includes(q.id),
  );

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
  SoundSystem.playClick();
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
    SoundSystem.playTransfer();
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
  SoundSystem.playCorrect();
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

  SoundSystem.playCorrect();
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

  SoundSystem.playNothing();
  renderAll();
}

function finishQuestion() {
  if (state.currentQuestion) {
    markCharacterUsed(state.currentQuestion.id);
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
  SoundSystem.playWin();
  createConfetti();
}

function getRanking() {
  return [...state.participants].sort((a, b) => b.score - a.score);
}

function newGame() {
  // Importante: NÃO apagamos a lista de personagens já usados aqui.
  // Ela só é reiniciada dentro de pickQuestion(), quando o ciclo de 200
  // personagens se esgota. "Novo jogo" reinicia só o placar da partida.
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
  if (!confettiBox) return;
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

function updateSoundButton() {
  if (!soundToggleBtn) return;
  const on = SoundSystem.isEnabled();
  soundToggleBtn.textContent = on ? "🔊" : "🔇";
  soundToggleBtn.setAttribute("aria-label", on ? "Desativar som" : "Ativar som");
  soundToggleBtn.classList.toggle("muted", !on);
}

document.querySelectorAll(".target-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.target = Number(btn.dataset.target);
    SoundSystem.playClick();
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

if (soundToggleBtn) {
  soundToggleBtn.addEventListener("click", () => {
    SoundSystem.toggle();
    updateSoundButton();
    SoundSystem.playClick();
  });
}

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
  if (safeGetItem(STORAGE_KEY)) {
    resumeBox.classList.remove("hidden");
  }

  updateSoundButton();
  renderAll();
});
