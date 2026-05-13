/* F1 WORLD 2026 - Inclusive Edition */

const TEAM_DATA = [
  {
    id: "mclaren",
    name: "McLaren",
    base: "Woking, Reino Unido",
    color: "#ff8700",
    logo: "assets/teams/mclaren-logo.png",
    carImage: "assets/cars/mclaren-car.svg",
    carName: "MCL40",
    sponsors: ["Google", "Dell Technologies", "OKX", "Mastercard", "Chrome"],
    drivers: ["lando-norris", "oscar-piastri"],
    history: [
      "Equipe historica fundada por Bruce McLaren, com multiplos titulos mundiais.",
      "Na nova era de 2026, aposta em eficiencia energetica, aerodinamica ativa e ritmo de prova.",
      "Lando Norris e Oscar Piastri formam uma dupla de continuidade tecnica e velocidade."
    ]
  },
  {
    id: "mercedes",
    name: "Mercedes",
    base: "Brackley, Reino Unido",
    color: "#00d2be",
    logo: "assets/teams/mercedes-logo.png",
    carImage: "assets/cars/mercedes-car.svg",
    carName: "W17",
    sponsors: ["PETRONAS", "INEOS", "adidas", "TeamViewer", "CrowdStrike"],
    drivers: ["george-russell", "kimi-antonelli"],
    history: [
      "A Mercedes segue como referencia de engenharia e execucao tatico-tecnica.",
      "Em 2026, reforca power unit e gerenciamento de energia por volta.",
      "George Russell e Kimi Antonelli conduzem o ciclo de renovacao."
    ]
  },
  {
    id: "red-bull-racing",
    name: "Red Bull Racing",
    base: "Milton Keynes, Reino Unido",
    color: "#1e41ff",
    logo: "assets/teams/red-bull-racing-logo.png",
    carImage: "assets/cars/red-bull-racing-car.svg",
    carName: "RB22",
    sponsors: ["Oracle", "Bybit", "Mobil 1", "TAG Heuer", "Castore"],
    drivers: ["max-verstappen", "isack-hadjar"],
    history: [
      "A equipe manteve DNA de alta performance e agressividade tecnica.",
      "O projeto de 2026 foca em eficiencia aerodinamica e estabilidade de corrida.",
      "Max Verstappen e Isack Hadjar compoem a dupla oficial."
    ]
  },
  {
    id: "ferrari",
    name: "Ferrari",
    base: "Maranello, Italia",
    color: "#e10600",
    logo: "assets/teams/ferrari-logo.webp",
    carImage: "assets/cars/ferrari-car.svg",
    carName: "SF-26",
    sponsors: ["HP", "Shell", "Santander", "Richard Mille", "Puma"],
    drivers: ["charles-leclerc", "lewis-hamilton"],
    history: [
      "A Ferrari carrega o maior patrimonio historico da Formula 1.",
      "No regulamento 2026, trabalha em pacote de eficiencia eletrica e velocidade de reta.",
      "Leclerc e Hamilton lideram a ofensiva em busca do topo."
    ]
  },
  {
    id: "williams",
    name: "Williams",
    base: "Grove, Reino Unido",
    color: "#005aff",
    logo: "assets/teams/williams-logo.png",
    carImage: "assets/cars/williams-car.svg",
    carName: "FW48",
    sponsors: ["Atlassian", "Duracell", "Gulf", "Komatsu", "Santander"],
    drivers: ["carlos-sainz", "alex-albon"],
    history: [
      "Uma das estruturas mais vitoriosas da historia, em reconstrucao tecnica.",
      "O foco de 2026 e consistencia no meio do grid com evolucao de longo prazo.",
      "Carlos Sainz e Alex Albon sustentam o projeto esportivo."
    ]
  },
  {
    id: "racing-bulls",
    name: "Racing Bulls",
    base: "Faenza, Italia",
    color: "#2f4fff",
    logo: "assets/teams/racing-bulls-logo.png",
    carImage: "assets/cars/racing-bulls-car.svg",
    carName: "VCARB 03",
    sponsors: ["Visa", "Cash App", "HUGO", "Puma", "Red Bull"],
    drivers: ["liam-lawson", "arvid-lindblad"],
    history: [
      "Estrutura historica de Faenza, tradicional no desenvolvimento de talentos.",
      "Em 2026, reforca simulacao e ganho de desempenho em classificacao.",
      "Liam Lawson e Arvid Lindblad compoem o lineup da nova era."
    ]
  },
  {
    id: "aston-martin",
    name: "Aston Martin",
    base: "Silverstone, Reino Unido",
    color: "#006f62",
    logo: "assets/teams/aston-martin-logo.png",
    carImage: "assets/cars/aston-martin-car.svg",
    carName: "AMR26",
    sponsors: ["Aramco", "Cognizant", "Valvoline", "JCB", "Boss"],
    drivers: ["fernando-alonso", "lance-stroll"],
    history: [
      "A equipe de Silverstone segue em expansao estrutural e tecnica.",
      "A temporada 2026 e tratada como consolidacao de competitividade.",
      "Fernando Alonso e Lance Stroll permanecem na dupla titular."
    ]
  },
  {
    id: "haas",
    name: "Haas",
    base: "Kannapolis, EUA / Banbury, Reino Unido",
    color: "#b6b6b6",
    logo: "assets/teams/haas-logo.png",
    carImage: "assets/cars/haas-car.svg",
    carName: "VF-26",
    sponsors: ["MoneyGram", "Haas Automation", "Toyota Gazoo Racing", "Palm Angels"],
    drivers: ["esteban-ocon", "oliver-bearman"],
    history: [
      "A Haas manteve foco em eficiencia operacional no novo ciclo.",
      "Em 2026, prioriza conversao de ritmo em pontos consistentes.",
      "Esteban Ocon e Oliver Bearman seguem no desenvolvimento do carro."
    ]
  },
  {
    id: "audi",
    name: "Audi F1 Team",
    base: "Hinwil, Suica",
    color: "#d50032",
    logo: "assets/teams/audi-logo.png",
    carImage: "assets/cars/audi-car.svg",
    carName: "Audi 2026",
    sponsors: ["Audi", "Castrol", "Orlen", "Stake", "Puma"],
    drivers: ["nico-hulkenberg", "gabriel-bortoleto"],
    history: [
      "A entrada oficial da Audi marca uma das maiores mudancas industriais recentes da categoria.",
      "O programa 2026 integra base de Hinwil e foco pesado em power unit.",
      "Nico Hulkenberg e Gabriel Bortoleto lideram a fase de estreia."
    ]
  },
  {
    id: "cadillac",
    name: "Cadillac F1 Team",
    base: "Estados Unidos",
    color: "#8f1f2f",
    logo: "assets/teams/cadillac-logo.png",
    carImage: "assets/cars/cadillac-car.svg",
    carName: "Cadillac 2026",
    sponsors: ["Cadillac", "GM", "Mobil", "AON", "TAG"],
    drivers: ["sergio-perez", "valtteri-bottas"],
    history: [
      "A Cadillac estreia na Formula 1 em 2026 com objetivo de crescimento progressivo.",
      "O time entra em ambiente de alto desafio tecnico e esportivo.",
      "Sergio Perez e Valtteri Bottas fornecem experiencia para acelerar a evolucao."
    ]
  },
  {
    id: "alpine",
    name: "Alpine",
    base: "Enstone / Viry-Chatillon",
    color: "#0090ff",
    logo: "assets/teams/alpine-logo.png",
    carImage: "assets/cars/alpine-car.svg",
    carName: "A526",
    sponsors: ["BWT", "Castrol", "Renault Group", "Binance", "MNTN"],
    drivers: ["pierre-gasly", "franco-colapinto"],
    history: [
      "A Alpine representa a tradicao esportiva do Grupo Renault.",
      "Com o regulamento 2026, reforca eficiencia energetica e tracao em baixa.",
      "Pierre Gasly e Franco Colapinto conduzem a temporada."
    ]
  }
];

const DRIVER_DATA = [
  { id: "lando-norris", name: "Lando Norris", number: 1, nationality: "Britanico", flag: "🇬🇧", bio: "Campeao vigente e referencia de ritmo.", image: "assets/drivers/lando-norris.svg" },
  { id: "oscar-piastri", name: "Oscar Piastri", number: 81, nationality: "Australiano", flag: "🇦🇺", bio: "Piloto tecnico e preciso em stints longos.", image: "assets/drivers/oscar-piastri.svg" },
  { id: "george-russell", name: "George Russell", number: 63, nationality: "Britanico", flag: "🇬🇧", bio: "Consistencia e agressividade controlada.", image: "assets/drivers/george-russell.svg" },
  { id: "kimi-antonelli", name: "Kimi Antonelli", number: 12, nationality: "Italiano", flag: "🇮🇹", bio: "Jovem talento em consolidacao na elite.", image: "assets/drivers/kimi-antonelli.svg" },
  { id: "max-verstappen", name: "Max Verstappen", number: 3, nationality: "Holandes", flag: "🇳🇱", bio: "Controle de corrida em altissimo nivel.", image: "assets/drivers/max-verstappen.svg" },
  { id: "isack-hadjar", name: "Isack Hadjar", number: 6, nationality: "Frances", flag: "🇫🇷", bio: "Ritmo agressivo e potencial de crescimento.", image: "assets/drivers/isack-hadjar.svg" },
  { id: "charles-leclerc", name: "Charles Leclerc", number: 16, nationality: "Monegasco", flag: "🇲🇨", bio: "Especialista em classificacao.", image: "assets/drivers/charles-leclerc.svg" },
  { id: "lewis-hamilton", name: "Lewis Hamilton", number: 44, nationality: "Britanico", flag: "🇬🇧", bio: "Sete vezes campeao mundial.", image: "assets/drivers/lewis-hamilton.svg" },
  { id: "carlos-sainz", name: "Carlos Sainz", number: 55, nationality: "Espanhol", flag: "🇪🇸", bio: "Leitura tatico-tecnica refinada.", image: "assets/drivers/carlos-sainz.svg" },
  { id: "alex-albon", name: "Alex Albon", number: 23, nationality: "Tailandes", flag: "🇹🇭", bio: "Eficiente em corridas de recuperacao.", image: "assets/drivers/alex-albon.svg" },
  { id: "liam-lawson", name: "Liam Lawson", number: 30, nationality: "Neozelandes", flag: "🇳🇿", bio: "Perfil agressivo e adaptacao rapida.", image: "assets/drivers/liam-lawson.svg" },
  { id: "arvid-lindblad", name: "Arvid Lindblad", number: 41, nationality: "Britanico", flag: "🇬🇧", bio: "Rookie de alta expectativa competitiva.", image: "assets/drivers/arvid-lindblad.svg" },
  { id: "fernando-alonso", name: "Fernando Alonso", number: 14, nationality: "Espanhol", flag: "🇪🇸", bio: "Bicampeao com forte leitura estrategica.", image: "assets/drivers/fernando-alonso.svg" },
  { id: "lance-stroll", name: "Lance Stroll", number: 18, nationality: "Canadense", flag: "🇨🇦", bio: "Experiencia importante no projeto.", image: "assets/drivers/lance-stroll.svg" },
  { id: "esteban-ocon", name: "Esteban Ocon", number: 31, nationality: "Frances", flag: "🇫🇷", bio: "Piloto completo no pelotao intermediario.", image: "assets/drivers/esteban-ocon.svg" },
  { id: "oliver-bearman", name: "Oliver Bearman", number: 87, nationality: "Britanico", flag: "🇬🇧", bio: "Jovem de boa velocidade de volta.", image: "assets/drivers/oliver-bearman.svg" },
  { id: "nico-hulkenberg", name: "Nico Hulkenberg", number: 27, nationality: "Alemao", flag: "🇩🇪", bio: "Piloto tecnico e consistente.", image: "assets/drivers/nico-hulkenberg.svg" },
  { id: "gabriel-bortoleto", name: "Gabriel Bortoleto", number: 5, nationality: "Brasileiro", flag: "🇧🇷", bio: "Nova geracao brasileira da F1.", image: "assets/drivers/gabriel-bortoleto.svg" },
  { id: "sergio-perez", name: "Sergio Perez", number: 11, nationality: "Mexicano", flag: "🇲🇽", bio: "Experiencia em provas de longa gestao.", image: "assets/drivers/sergio-perez.svg" },
  { id: "valtteri-bottas", name: "Valtteri Bottas", number: 77, nationality: "Finlandes", flag: "🇫🇮", bio: "Especialista em acerto e ritmo de classificacao.", image: "assets/drivers/valtteri-bottas.svg" },
  { id: "pierre-gasly", name: "Pierre Gasly", number: 10, nationality: "Frances", flag: "🇫🇷", bio: "Equilibrio entre ritmo e estrategia.", image: "assets/drivers/pierre-gasly.svg" },
  { id: "franco-colapinto", name: "Franco Colapinto", number: 43, nationality: "Argentino", flag: "🇦🇷", bio: "Piloto em crescimento tecnico rapido.", image: "assets/drivers/franco-colapinto.svg" }
];

const TRACKS_2026 = [
  {
    round: 1, gp: "GP da Australia", country: "Australia", city: "Melbourne", circuit: "Albert Park",
    date: "06 a 08 de marco de 2026", month: "MAR", flag: "🇦🇺", length: "5,278 km", laps: 57, turns: 14,
    layout: "assets/tracks/australia-layout.svg", lapRecord: "1:19.813 — Charles Leclerc (2024)",
    curiosity: "Etapa de abertura da temporada 2026.",
    layoutDescription: "Albert Park combina retas medias com curvas rapidas de apoio. O circuito e semi-permanente, com aderencia que evolui ao longo do fim de semana."
  },
  {
    round: 2, gp: "GP da China", country: "China", city: "Xangai", circuit: "Shanghai International Circuit",
    date: "13 a 15 de marco de 2026", month: "MAR", flag: "🇨🇳", length: "5,451 km", laps: 56, turns: 16,
    layout: "assets/tracks/china-layout.svg", lapRecord: "1:32.238 — Michael Schumacher (2004)",
    curiosity: "Setor 1 tecnico com curvas de longo raio.",
    layoutDescription: "O tracado de Xangai comeca com uma curva longa em espiral, seguida por frenagens fortes e zona de alta velocidade na reta oposta."
  },
  {
    round: 3, gp: "GP do Japao", country: "Japao", city: "Suzuka", circuit: "Suzuka Circuit",
    date: "27 a 29 de marco de 2026", month: "MAR", flag: "🇯🇵", length: "5,807 km", laps: 53, turns: 18,
    layout: "assets/tracks/japan-layout.svg", lapRecord: "1:30.983 — Lewis Hamilton (2019)",
    curiosity: "Tracado classico em formato de 8.",
    layoutDescription: "Suzuka e anti-horario parcial com esses de alta no setor inicial, transicao tecnica no setor central e grande desafio de equilibrio aerodinamico."
  },
  {
    round: 4, gp: "GP de Miami", country: "Estados Unidos", city: "Miami", circuit: "Miami International Autodrome",
    date: "01 a 03 de maio de 2026", month: "MAI", flag: "🇺🇸", length: "5,412 km", laps: 57, turns: 19,
    layout: "assets/tracks/miami-layout.svg", lapRecord: "1:29.708 — Max Verstappen (2023)",
    curiosity: "Pista moderna com forte impacto de tracao.",
    layoutDescription: "Miami mistura sequencias lentas com retas importantes de DRS. A tracao na saida das curvas lentas define o ritmo de volta."
  },
  {
    round: 5, gp: "GP do Canada", country: "Canada", city: "Montreal", circuit: "Circuit Gilles-Villeneuve",
    date: "22 a 24 de maio de 2026", month: "MAI", flag: "🇨🇦", length: "4,361 km", laps: 70, turns: 14,
    layout: "assets/tracks/canada-layout.svg", lapRecord: "1:13.078 — Valtteri Bottas (2019)",
    curiosity: "Freagens fortes e uso intenso de kerbs.",
    layoutDescription: "Montreal e um tracado de aceleracao e frenagem. Chicanes e retas longas culminam no famoso muro dos campeoes."
  },
  {
    round: 6, gp: "GP de Monaco", country: "Monaco", city: "Monte Carlo", circuit: "Circuit de Monaco",
    date: "05 a 07 de junho de 2026", month: "JUN", flag: "🇲🇨", length: "3,337 km", laps: 78, turns: 19,
    layout: "assets/tracks/monaco-layout.svg", lapRecord: "1:12.909 — Lewis Hamilton (2021)",
    curiosity: "Qualificacao define boa parte do resultado.",
    layoutDescription: "Monaco e estreito, travado e sem margem de erro. A curva da Loews e o tunel marcam o contraste entre baixa e alta velocidade."
  },
  {
    round: 7, gp: "GP da Espanha", country: "Espanha", city: "Barcelona", circuit: "Circuit de Barcelona-Catalunya",
    date: "12 a 14 de junho de 2026", month: "JUN", flag: "🇪🇸", length: "4,657 km", laps: 66, turns: 14,
    layout: "assets/tracks/spain-layout.svg", lapRecord: "1:16.330 — Max Verstappen (2023)",
    curiosity: "Circuito tradicional para leitura aerodinamica.",
    layoutDescription: "Barcelona alterna curvas rapidas de apoio e trechos de tracao, servindo como referencia completa de desempenho."
  },
  {
    round: 8, gp: "GP da Austria", country: "Austria", city: "Spielberg", circuit: "Red Bull Ring",
    date: "26 a 28 de junho de 2026", month: "JUN", flag: "🇦🇹", length: "4,326 km", laps: 70, turns: 10,
    layout: "assets/tracks/austria-layout.svg", lapRecord: "1:05.619 — Carlos Sainz (2020)",
    curiosity: "Volta curta e alta densidade de acao.",
    layoutDescription: "O Red Bull Ring tem poucas curvas, grandes frenagens e retomadas em subida, com voltas muito rapidas."
  },
  {
    round: 9, gp: "GP da Gra-Bretanha", country: "Reino Unido", city: "Silverstone", circuit: "Silverstone Circuit",
    date: "03 a 05 de julho de 2026", month: "JUL", flag: "🇬🇧", length: "5,891 km", laps: 52, turns: 18,
    layout: "assets/tracks/silverstone-layout.svg", lapRecord: "1:27.097 — Max Verstappen (2020)",
    curiosity: "Maggots-Becketts e referencia mundial.",
    layoutDescription: "Silverstone privilegia alta velocidade e mudancas rapidas de direcao. Exige estabilidade aerodinamica em apoio."
  },
  {
    round: 10, gp: "GP da Belgica", country: "Belgica", city: "Stavelot", circuit: "Circuit de Spa-Francorchamps",
    date: "17 a 19 de julho de 2026", month: "JUL", flag: "🇧🇪", length: "7,004 km", laps: 44, turns: 19,
    layout: "assets/tracks/spa-layout.svg", lapRecord: "1:44.701 — Sergio Perez (2024)",
    curiosity: "Pista longa com variacao de clima local.",
    layoutDescription: "Spa e extensa e ondulada. O complexo Eau Rouge-Raidillon e uma das passagens mais famosas da Formula 1."
  },
  {
    round: 11, gp: "GP da Hungria", country: "Hungria", city: "Mogyorod", circuit: "Hungaroring",
    date: "24 a 26 de julho de 2026", month: "JUL", flag: "🇭🇺", length: "4,381 km", laps: 70, turns: 14,
    layout: "assets/tracks/hungary-layout.svg", lapRecord: "1:16.627 — Lewis Hamilton (2020)",
    curiosity: "Baixa velocidade media e alto desgaste.",
    layoutDescription: "Hungaroring e travado, com poucas retas longas e muitas curvas seguidas, favorecendo carros bem balanceados."
  },
  {
    round: 12, gp: "GP da Holanda", country: "Holanda", city: "Zandvoort", circuit: "Circuit Zandvoort",
    date: "21 a 23 de agosto de 2026", month: "AGO", flag: "🇳🇱", length: "4,259 km", laps: 72, turns: 14,
    layout: "assets/tracks/zandvoort-layout.svg", lapRecord: "1:11.097 — Lewis Hamilton (2021)",
    curiosity: "Curvas inclinadas e fluxo classico.",
    layoutDescription: "Zandvoort mistura curvas inclinadas e trechos rapidos, exigindo precisao milimetrica de entrada e saida."
  },
  {
    round: 13, gp: "GP da Italia", country: "Italia", city: "Monza", circuit: "Monza",
    date: "04 a 06 de setembro de 2026", month: "SET", flag: "🇮🇹", length: "5,793 km", laps: 53, turns: 11,
    layout: "assets/tracks/monza-layout.svg", lapRecord: "1:21.046 — Rubens Barrichello (2004)",
    curiosity: "Templo da velocidade com baixa asa.",
    layoutDescription: "Monza prioriza reta e frenagem. A eficiencia aerodinamica e fundamental para velocidade final."
  },
  {
    round: 14, gp: "GP da Espanha - Madrid", country: "Espanha", city: "Madrid", circuit: "Madring",
    date: "11 a 13 de setembro de 2026", month: "SET", flag: "🇪🇸", length: "5,474 km", laps: 57, turns: 22,
    layout: "assets/tracks/madrid-layout.svg", lapRecord: "A definir",
    curiosity: "Novo circuito urbano no calendario 2026.",
    layoutDescription: "Madring combina zonas urbanas e trechos de alta, com setores mistos de tracao e apoio."
  },
  {
    round: 15, gp: "GP do Azerbaijao", country: "Azerbaijao", city: "Baku", circuit: "Baku City Circuit",
    date: "24 a 26 de setembro de 2026", month: "SET", flag: "🇦🇿", length: "6,003 km", laps: 51, turns: 20,
    layout: "assets/tracks/baku-layout.svg", lapRecord: "1:43.009 — Charles Leclerc (2019)",
    curiosity: "Trecho estreito no castelo e reta longa.",
    layoutDescription: "Baku alterna muro muito proximo no setor antigo e uma reta enorme que favorece ultrapassagens."
  },
  {
    round: 16, gp: "GP de Singapura", country: "Singapura", city: "Singapura", circuit: "Marina Bay Street Circuit",
    date: "09 a 11 de outubro de 2026", month: "OUT", flag: "🇸🇬", length: "4,928 km", laps: 62, turns: 19,
    layout: "assets/tracks/singapore-layout.svg", lapRecord: "1:34.486 — Daniel Ricciardo (2024)",
    curiosity: "Noite quente e corrida de alta exigencia fisica.",
    layoutDescription: "Singapura e de rua, com curvas lentas e media velocidade. O calor e a umidade elevam a dificuldade."
  },
  {
    round: 17, gp: "GP dos Estados Unidos", country: "Estados Unidos", city: "Austin", circuit: "Circuit of the Americas",
    date: "23 a 25 de outubro de 2026", month: "OUT", flag: "🇺🇸", length: "5,513 km", laps: 56, turns: 20,
    layout: "assets/tracks/austin-layout.svg", lapRecord: "1:36.169 — Charles Leclerc (2019)",
    curiosity: "Setor 1 de alta exige frente precisa.",
    layoutDescription: "Austin inicia com subida para a curva 1 e sequencia de curvas inspiradas em circuitos classicos."
  },
  {
    round: 18, gp: "GP do Mexico", country: "Mexico", city: "Cidade do Mexico", circuit: "Autodromo Hermanos Rodriguez",
    date: "30 de outubro a 01 de novembro de 2026", month: "NOV", flag: "🇲🇽", length: "4,304 km", laps: 71, turns: 17,
    layout: "assets/tracks/mexico-layout.svg", lapRecord: "1:17.774 — Valtteri Bottas (2021)",
    curiosity: "Altitude muda acerto aero e freio.",
    layoutDescription: "O circuito fica em altitude elevada, reduzindo downforce e alterando o comportamento de freio e tracao."
  },
  {
    round: 19, gp: "GP de Sao Paulo", country: "Brasil", city: "Sao Paulo", circuit: "Autodromo Jose Carlos Pace / Interlagos",
    date: "06 a 08 de novembro de 2026", month: "NOV", flag: "🇧🇷", length: "4,309 km", laps: 71, turns: 15,
    layout: "assets/tracks/interlagos-layout.svg", lapRecord: "1:10.540 — Valtteri Bottas (2018)",
    curiosity: "Palco de decisoes historicas de titulo.",
    layoutDescription: "Interlagos e anti-horario, com retas curtas, elevacao forte e o famoso S do Senna logo apos a largada."
  },
  {
    round: 20, gp: "GP de Las Vegas", country: "Estados Unidos", city: "Las Vegas", circuit: "Las Vegas Strip Circuit",
    date: "19 a 21 de novembro de 2026", month: "NOV", flag: "🇺🇸", length: "6,201 km", laps: 50, turns: 17,
    layout: "assets/tracks/las-vegas-layout.svg", lapRecord: "1:35.490 — Oscar Piastri (2024)",
    curiosity: "Noite fria e reta longa no Strip.",
    layoutDescription: "Las Vegas e corrida noturna de rua, com longas retas e freagens fortes entre curvas de 90 graus."
  },
  {
    round: 21, gp: "GP do Catar", country: "Catar", city: "Lusail", circuit: "Lusail International Circuit",
    date: "27 a 29 de novembro de 2026", month: "NOV", flag: "🇶🇦", length: "5,419 km", laps: 57, turns: 16,
    layout: "assets/tracks/qatar-layout.svg", lapRecord: "1:22.384 — Lando Norris (2024)",
    curiosity: "Curvas de media e alta exigem estabilidade.",
    layoutDescription: "Lusail possui sequencias fluidas de media e alta, com elevada carga lateral ao longo da volta."
  },
  {
    round: 22, gp: "GP de Abu Dhabi", country: "Emirados Arabes Unidos", city: "Abu Dhabi", circuit: "Yas Marina Circuit",
    date: "04 a 06 de dezembro de 2026", month: "DEZ", flag: "🇦🇪", length: "5,281 km", laps: 58, turns: 16,
    layout: "assets/tracks/abu-dhabi-layout.svg", lapRecord: "1:25.637 — Kevin Magnussen (2024)",
    curiosity: "Final de campeonato em transicao dia-noite.",
    layoutDescription: "Yas Marina alterna zonas tecnicas e retas importantes, com mudanca de luminosidade ao longo da prova."
  }
];

const PRODUCT_DATA = [
  { id: "camiseta", name: "Camiseta Oficial F1", price: 149.9, image: "assets/products/camiseta-oficial-f1.svg" },
  { id: "meia", name: "Meia F1 Racing", price: 49.9, image: "assets/products/meia-f1-racing.svg" },
  { id: "jaqueta", name: "Jaqueta Bomber F1", price: 329.9, image: "assets/products/jaqueta-bomber-f1.svg" },
  { id: "bone", name: "Bone F1 Team", price: 119.9, image: "assets/products/bone-f1-team.svg" },
  { id: "quadro", name: "Quadro Decorativo F1", price: 199.9, image: "assets/products/quadro-decorativo-f1.svg" },
  { id: "calca", name: "Calca F1 Paddock", price: 239.9, image: "assets/products/calca-f1-paddock.svg" }
];

const BRAZIL_LEGENDS = [
  { name: "Ayrton Senna", titles: "3x campeao mundial", wins: "41 vitorias", text: "Referencia tecnica de velocidade.", image: "assets/drivers/ayrton-senna.svg" },
  { name: "Nelson Piquet", titles: "3x campeao mundial", wins: "23 vitorias", text: "Mestre estrategico da era turbo.", image: "assets/drivers/nelson-piquet.svg" },
  { name: "Emerson Fittipaldi", titles: "2x campeao mundial", wins: "14 vitorias", text: "Pioneiro brasileiro no topo.", image: "assets/drivers/emerson-fittipaldi.svg" },
  { name: "Rubens Barrichello", titles: "Vice-campeao 2002/2004", wins: "11 vitorias", text: "Longevidade e consistencia.", image: "assets/drivers/rubens-barrichello.svg" },
  { name: "Felipe Massa", titles: "Vice-campeao 2008", wins: "11 vitorias", text: "Velocidade e ligacao com Interlagos.", image: "assets/drivers/felipe-massa.svg" }
];

const MARQUEE_TRACKS = [
  "Australia", "China", "Japao", "Miami", "Canada", "Monaco", "Espanha (Barcelona)", "Austria", "Gra-Bretanha",
  "Belgica", "Hungria", "Holanda", "Italia", "Espanha (Madrid)", "Azerbaijao", "Singapura", "Austin", "Mexico",
  "Sao Paulo", "Las Vegas", "Catar", "Abu Dhabi"
];

const CART_KEY = "f1_world_2026_cart";
const THEME_KEY = "f1_world_2026_theme";
const SPLASH_KEY = "f1_world_2026_splash";
const A11Y_KEY = "f1_world_2026_a11y";
const MAX_VERSTAPPEN_CHANT_PATH = "uadio/tu-tu-tu-du-max-verstappen.mp3";

const state = {
  cart: [],
  selectedProduct: null,
  selectedSize: null,
  accessibility: {
    mode: "default",
    captions: true,
    fontScale: 100,
    highContrast: false,
    onboardingDone: false,
    lastAudio: ""
  },
  focus: {
    lastTrigger: null,
    trapHandler: null
  }
};

const els = {
  screenReaderLive: document.getElementById("screenReaderLive"),
  visualFeedback: document.getElementById("visualFeedback"),
  a11yOnboarding: document.getElementById("a11yOnboarding"),
  a11yDialog: document.getElementById("a11yOnboardingDialog"),
  a11yStep1: document.getElementById("a11yStep1"),
  a11yStep2: document.getElementById("a11yStep2"),
  a11yYes: document.getElementById("a11yYes"),
  a11yNo: document.getElementById("a11yNo"),
  a11yHearing: document.getElementById("a11yHearing"),
  a11yVisual: document.getElementById("a11yVisual"),
  a11yBack: document.getElementById("a11yBack"),
  splash: document.getElementById("splash"),
  splashLogo: document.getElementById("splashLogo"),
  splashFallback: document.getElementById("splashFallback"),
  app: document.getElementById("app"),
  headerLogo: document.getElementById("headerLogo"),
  themeToggle: document.getElementById("themeToggle"),
  menuToggle: document.getElementById("menuToggle"),
  drawer: document.getElementById("mobileDrawer"),
  drawerClose: document.getElementById("drawerClose"),
  drawerBackdrop: document.getElementById("drawerBackdrop"),
  marqueeLine: document.getElementById("marqueeLine"),
  teamsGrid: document.getElementById("teamsGrid"),
  tracksGrid: document.getElementById("tracksGrid"),
  productsGrid: document.getElementById("productsGrid"),
  legendsGrid: document.getElementById("legendsGrid"),
  modal: document.getElementById("globalModal"),
  modalPanel: document.getElementById("globalModalPanel"),
  modalTitle: document.getElementById("modalTitle"),
  modalBody: document.getElementById("modalBody"),
  modalClose: document.getElementById("modalClose"),
  cartFab: document.getElementById("cartFab"),
  cartCount: document.getElementById("cartCount"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartClose: document.getElementById("cartClose"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartItems: document.getElementById("cartItems"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  contactForm: document.getElementById("contactForm"),
  submitBtn: document.getElementById("submitBtn"),
  formStatus: document.getElementById("formStatus"),
  toastContainer: document.getElementById("toastContainer"),
  a11yFab: document.getElementById("a11yFab"),
  a11yPanel: document.getElementById("a11yPanel"),
  a11yPanelClose: document.getElementById("a11yPanelClose"),
  a11yPanelBackdrop: document.getElementById("a11yPanelBackdrop"),
  a11yStatus: document.getElementById("a11yStatus"),
  modeDefaultBtn: document.getElementById("modeDefaultBtn"),
  modeHearingBtn: document.getElementById("modeHearingBtn"),
  modeVisualBtn: document.getElementById("modeVisualBtn"),
  toggleCaptionsBtn: document.getElementById("toggleCaptionsBtn"),
  stopAudioBtn: document.getElementById("stopAudioBtn"),
  repeatAudioBtn: document.getElementById("repeatAudioBtn"),
  disableVisualBtn: document.getElementById("disableVisualBtn"),
  fontIncreaseBtn: document.getElementById("fontIncreaseBtn"),
  fontDecreaseBtn: document.getElementById("fontDecreaseBtn"),
  contrastToggleBtn: document.getElementById("contrastToggleBtn")
};

let maxVerstappenChantAudio = null;
let maxVerstappenChantTimer = null;

function money(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function byDriverId(id) {
  return DRIVER_DATA.find((driver) => driver.id === id);
}

function getFocusable(container) {
  if (!container) return [];
  return [...container.querySelectorAll("a,button,input,textarea,select,[tabindex]:not([tabindex='-1'])")]
    .filter((el) => !el.hasAttribute("disabled") && !el.getAttribute("aria-hidden"));
}

function setFocusTrap(container) {
  releaseFocusTrap();
  state.focus.trapHandler = (event) => {
    if (event.key !== "Tab") return;
    const focusable = getFocusable(container);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
      return;
    }
    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
  document.addEventListener("keydown", state.focus.trapHandler);
  const focusable = getFocusable(container);
  if (focusable.length) focusable[0].focus();
}

function releaseFocusTrap() {
  if (state.focus.trapHandler) {
    document.removeEventListener("keydown", state.focus.trapHandler);
    state.focus.trapHandler = null;
  }
}

function rememberTrigger(trigger) {
  state.focus.lastTrigger = trigger || document.activeElement;
}

function restoreFocus() {
  if (state.focus.lastTrigger && typeof state.focus.lastTrigger.focus === "function") {
    state.focus.lastTrigger.focus();
  }
  state.focus.lastTrigger = null;
}

function speakChunked(text, force = false) {
  if (!force && state.accessibility.mode !== "visual") return;
  if (!("speechSynthesis" in window)) return;
  const clean = String(text || "").trim();
  if (!clean) return;
  window.speechSynthesis.cancel();
  state.accessibility.lastAudio = clean;

  const chunks = [];
  const parts = clean.split(/(?<=[.!?])\s+/);
  let current = "";
  parts.forEach((part) => {
    if ((current + " " + part).trim().length > 180) {
      if (current) chunks.push(current.trim());
      current = part;
    } else {
      current += " " + part;
    }
  });
  if (current.trim()) chunks.push(current.trim());
  if (!chunks.length) chunks.push(clean);

  let index = 0;
  const speakNext = () => {
    if (index >= chunks.length) return;
    const utter = new SpeechSynthesisUtterance(chunks[index]);
    utter.lang = "pt-BR";
    utter.rate = 0.95;
    utter.pitch = 1;
    utter.volume = 1;
    utter.onend = () => {
      index += 1;
      speakNext();
    };
    window.speechSynthesis.speak(utter);
  };
  speakNext();
}

function stopMaxVerstappenChant() {
  if (maxVerstappenChantTimer) {
    clearTimeout(maxVerstappenChantTimer);
    maxVerstappenChantTimer = null;
  }
  if (!maxVerstappenChantAudio) return;
  maxVerstappenChantAudio.pause();
  maxVerstappenChantAudio.currentTime = 0;
}

function playMaxVerstappenChant() {
  if (state.accessibility.mode !== "visual") return;
  if (!maxVerstappenChantAudio) {
    maxVerstappenChantAudio = new Audio(MAX_VERSTAPPEN_CHANT_PATH);
    maxVerstappenChantAudio.preload = "auto";
  }
  stopMaxVerstappenChant();
  const playPromise = maxVerstappenChantAudio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      /* ignore autoplay or source errors */
    });
  }
}

function playMaxVerstappenChantAfterSpeech() {
  if (state.accessibility.mode !== "visual") return;
  stopMaxVerstappenChant();
  const tryPlay = () => {
    if (!("speechSynthesis" in window) || !window.speechSynthesis.speaking) {
      playMaxVerstappenChant();
      return;
    }
    maxVerstappenChantTimer = setTimeout(tryPlay, 180);
  };
  maxVerstappenChantTimer = setTimeout(tryPlay, 220);
}

function stopAudio() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  stopMaxVerstappenChant();
}

function repeatAudio() {
  if (state.accessibility.lastAudio) speakChunked(state.accessibility.lastAudio, true);
}

function updateLiveRegion(text) {
  if (!els.screenReaderLive) return;
  els.screenReaderLive.textContent = "";
  setTimeout(() => {
    els.screenReaderLive.textContent = text;
  }, 10);
}

function showVisualFeedback(text, force = false) {
  if (!state.accessibility.captions && !force) return;
  if (state.accessibility.mode !== "hearing" && !force) return;
  if (!els.visualFeedback) return;
  els.visualFeedback.textContent = text;
  els.visualFeedback.classList.add("show");
  clearTimeout(showVisualFeedback.timer);
  showVisualFeedback.timer = setTimeout(() => {
    els.visualFeedback.classList.remove("show");
  }, 1800);
}

function announce(text, opts = {}) {
  const { forceVisual = false, forceAudio = false } = opts;
  updateLiveRegion(text);
  showVisualFeedback(text, forceVisual);
  speakChunked(text, forceAudio);
}

function saveA11ySettings() {
  localStorage.setItem(A11Y_KEY, JSON.stringify(state.accessibility));
}

function loadA11ySettings() {
  try {
    const raw = localStorage.getItem(A11Y_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    state.accessibility = {
      ...state.accessibility,
      ...parsed
    };
  } catch {
    /* ignore */
  }
}

function applyA11yState(announceMode = false) {
  document.body.classList.remove("accessibility-hearing", "accessibility-visual", "high-contrast");
  if (state.accessibility.mode === "hearing") {
    document.body.classList.add("accessibility-hearing");
  }
  if (state.accessibility.mode === "visual") {
    document.body.classList.add("accessibility-visual");
  }
  if (state.accessibility.highContrast) {
    document.body.classList.add("high-contrast");
  }
  if (state.accessibility.mode !== "visual") {
    stopMaxVerstappenChant();
  }
  document.body.style.setProperty("--font-scale", String(state.accessibility.fontScale / 100));
  if (announceMode) {
    if (state.accessibility.mode === "hearing") {
      announce("Modo para deficiencia auditiva ativado.", { forceVisual: true });
    } else if (state.accessibility.mode === "visual") {
      announce("Modo para deficiencia visual ativado. Leitura em audio habilitada.", { forceVisual: true, forceAudio: true });
    } else {
      announce("Modo padrao ativado.", { forceVisual: true, forceAudio: true });
    }
  }
}

function bindLogoFallbacks() {
  const bind = (img, fallback, fallbackText = false) => {
    if (!img) return;
    img.addEventListener("error", () => {
      if (img.dataset.failedOnce !== "1") {
        img.dataset.failedOnce = "1";
        img.src = fallback;
        return;
      }
      if (fallbackText && els.splashFallback) {
        img.hidden = true;
        els.splashFallback.hidden = false;
      }
    });
  };
  bind(els.splashLogo, "assets/logos/f1-logo-fallback.svg", true);
  bind(els.headerLogo, "assets/logos/f1-logo-fallback.svg");
}

function setupImageFallbacks(root) {
  if (!root) return;
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied === "1") return;
      img.dataset.fallbackApplied = "1";
      img.src = img.dataset.fallback;
    });
  });
}

function applySavedTheme() {
  if (localStorage.getItem(THEME_KEY) === "light") document.body.classList.add("light-mode");
}

function toggleTheme() {
  document.body.classList.toggle("light-mode");
  localStorage.setItem(THEME_KEY, document.body.classList.contains("light-mode") ? "light" : "dark");
  els.themeToggle.classList.remove("active");
  requestAnimationFrame(() => els.themeToggle.classList.add("active"));
  announce(`Tema ${document.body.classList.contains("light-mode") ? "claro" : "escuro"} ativado.`, { forceVisual: true });
}

function startSplashFlow() {
  const seen = sessionStorage.getItem(SPLASH_KEY) === "1";
  if (seen) {
    els.splash.classList.add("hide");
    els.app.classList.add("reveal");
    els.app.setAttribute("aria-hidden", "false");
    if (state.accessibility.mode === "visual") {
      announce("Site carregado. Nova Era da Formula 1 2026.", { forceAudio: true, forceVisual: true });
    }
    return;
  }

  requestAnimationFrame(() => {
    els.splash.classList.add("animate");
  });

  setTimeout(() => {
    els.splash.classList.add("hide");
    els.app.classList.add("reveal");
    els.app.setAttribute("aria-hidden", "false");
    sessionStorage.setItem(SPLASH_KEY, "1");
    if (state.accessibility.mode === "visual") {
      announce("Bem-vindo ao site F1 World 2026. Use o menu para navegar entre equipes, pistas, loja, Brasil e contato.", { forceAudio: true, forceVisual: true });
    }
  }, 3000);
}

function hideOnboarding() {
  els.a11yOnboarding.classList.remove("active");
  els.a11yOnboarding.setAttribute("aria-hidden", "true");
  releaseFocusTrap();
}

function showOnboarding() {
  els.a11yOnboarding.classList.add("active");
  els.a11yOnboarding.setAttribute("aria-hidden", "false");
  els.a11yStep1.hidden = false;
  els.a11yStep2.hidden = true;
  setFocusTrap(els.a11yDialog);
}

function initOnboardingFlow() {
  if (state.accessibility.onboardingDone) return false;
  showOnboarding();

  const confirmAndStart = () => {
    state.accessibility.onboardingDone = true;
    saveA11ySettings();
    applyA11yState(true);
    hideOnboarding();
    startSplashFlow();
  };

  els.a11yNo.addEventListener("click", () => {
    state.accessibility.mode = "default";
    confirmAndStart();
  }, { once: true });

  els.a11yYes.addEventListener("click", () => {
    els.a11yStep1.hidden = true;
    els.a11yStep2.hidden = false;
    setFocusTrap(els.a11yDialog);
  }, { once: true });

  els.a11yBack.addEventListener("click", () => {
    els.a11yStep1.hidden = false;
    els.a11yStep2.hidden = true;
    setFocusTrap(els.a11yDialog);
  });

  els.a11yHearing.addEventListener("click", () => {
    state.accessibility.mode = "hearing";
    confirmAndStart();
  }, { once: true });

  els.a11yVisual.addEventListener("click", () => {
    state.accessibility.mode = "visual";
    confirmAndStart();
  }, { once: true });

  return true;
}

function setMode(mode) {
  state.accessibility.mode = mode;
  saveA11ySettings();
  applyA11yState(true);
}

function setCaptionsEnabled() {
  state.accessibility.captions = !state.accessibility.captions;
  saveA11ySettings();
  announce(`Legendas visuais ${state.accessibility.captions ? "ativadas" : "desativadas"}.`, { forceVisual: true, forceAudio: true });
}

function changeFont(delta) {
  const next = Math.max(90, Math.min(140, state.accessibility.fontScale + delta));
  state.accessibility.fontScale = next;
  saveA11ySettings();
  applyA11yState(false);
  announce(`Tamanho de fonte ajustado para ${next} por cento.`, { forceVisual: true, forceAudio: true });
}

function toggleContrast() {
  state.accessibility.highContrast = !state.accessibility.highContrast;
  saveA11ySettings();
  applyA11yState(false);
  announce(`Alto contraste ${state.accessibility.highContrast ? "ativado" : "desativado"}.`, { forceVisual: true, forceAudio: true });
}

function openA11yPanel() {
  rememberTrigger(els.a11yFab);
  els.a11yPanel.classList.add("open");
  els.a11yPanel.setAttribute("aria-hidden", "false");
  els.a11yPanelBackdrop.classList.add("active");
  els.a11yFab.setAttribute("aria-expanded", "true");
  setFocusTrap(els.a11yPanel);
}

function closeA11yPanel() {
  els.a11yPanel.classList.remove("open");
  els.a11yPanel.setAttribute("aria-hidden", "true");
  els.a11yPanelBackdrop.classList.remove("active");
  els.a11yFab.setAttribute("aria-expanded", "false");
  releaseFocusTrap();
  restoreFocus();
}

function initA11yPanel() {
  els.a11yFab.addEventListener("click", openA11yPanel);
  els.a11yPanelClose.addEventListener("click", closeA11yPanel);
  els.a11yPanelBackdrop.addEventListener("click", closeA11yPanel);

  els.modeDefaultBtn.addEventListener("click", () => setMode("default"));
  els.modeHearingBtn.addEventListener("click", () => setMode("hearing"));
  els.modeVisualBtn.addEventListener("click", () => setMode("visual"));
  els.toggleCaptionsBtn.addEventListener("click", setCaptionsEnabled);
  els.stopAudioBtn.addEventListener("click", stopAudio);
  els.repeatAudioBtn.addEventListener("click", repeatAudio);
  els.disableVisualBtn.addEventListener("click", () => setMode("default"));
  els.fontIncreaseBtn.addEventListener("click", () => changeFont(10));
  els.fontDecreaseBtn.addEventListener("click", () => changeFont(-10));
  els.contrastToggleBtn.addEventListener("click", toggleContrast);
}

function initMarquee() {
  const line = MARQUEE_TRACKS.map((track) => `<span>${track} &#127937;</span>`).join("");
  els.marqueeLine.innerHTML = line + line;
}

function openDrawer() {
  rememberTrigger(els.menuToggle);
  els.drawer.classList.add("open");
  els.drawerBackdrop.classList.add("active");
  document.body.classList.add("no-scroll");
  els.menuToggle.setAttribute("aria-expanded", "true");
  setFocusTrap(els.drawer);
  announce("Menu mobile aberto.", { forceVisual: true });
}

function closeDrawer() {
  els.drawer.classList.remove("open");
  els.drawerBackdrop.classList.remove("active");
  els.menuToggle.setAttribute("aria-expanded", "false");
  releaseFocusTrap();
  restoreFocus();
  if (!els.modal.classList.contains("active") && !els.cartDrawer.classList.contains("open")) {
    document.body.classList.remove("no-scroll");
  }
}

function initDrawer() {
  els.menuToggle.addEventListener("click", openDrawer);
  els.drawerClose.addEventListener("click", closeDrawer);
  els.drawerBackdrop.addEventListener("click", closeDrawer);
  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", () => {
      closeDrawer();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        const title = target.querySelector(".section-title, h1");
        if (title) announce(`Navegando para ${title.textContent}.`, { forceVisual: true });
      }
    });
  });
}

function renderLegends() {
  els.legendsGrid.innerHTML = BRAZIL_LEGENDS.map((legend) => `
    <article class="legend-card">
      <img src="${legend.image}" alt="Imagem de ${legend.name}" loading="lazy" data-fallback="assets/drivers/ayrton-senna.svg">
      <div class="legend-body">
        <strong>${legend.name}</strong>
        <p>${legend.titles}</p>
        <p>${legend.wins}</p>
        <p>${legend.text}</p>
      </div>
    </article>
  `).join("");
  setupImageFallbacks(els.legendsGrid);
}

function renderTeams() {
  els.teamsGrid.innerHTML = TEAM_DATA.map((team) => {
    const drivers = team.drivers.map((id) => byDriverId(id)).filter(Boolean);
    const audio = `${team.name}. Base em ${team.base}. Pilotos: ${drivers.map((driver) => driver.name).join(" e ")}. Clique para ouvir mais detalhes.`;
    return `
      <article class="card team-card" style="--team-color:${team.color}">
        <div class="team-logo-box">
          <img src="${team.logo}" alt="Logo da equipe ${team.name}" loading="lazy" data-fallback="assets/teams/mclaren-logo.svg">
        </div>
        <div class="team-head">
          <h3 class="team-name">${team.name}</h3>
          <span class="badge-2026">2026</span>
        </div>
        <p class="team-meta"><strong>Base:</strong> ${team.base}</p>
        <p class="team-drivers"><strong>Pilotos:</strong> ${drivers.map((driver) => driver.name).join(" e ")}</p>
        <button
          class="btn btn-primary team-detail-btn"
          data-team-id="${team.id}"
          data-audio="${audio}"
          aria-label="Ver detalhes da equipe ${team.name}">
          Ver detalhes
        </button>
      </article>
    `;
  }).join("");

  setupImageFallbacks(els.teamsGrid);

  els.teamsGrid.querySelectorAll(".team-detail-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const team = TEAM_DATA.find((item) => item.id === button.dataset.teamId);
      if (team) openTeamModal(team, button);
    });
  });
}

function renderTracks() {
  els.tracksGrid.innerHTML = TRACKS_2026.map((track) => {
    const audio = `Grande Premio ${track.gp}. Circuito ${track.circuit}. Corrida em ${track.date}. Comprimento ${track.length}. ${track.laps} voltas.`;
    return `
      <article class="card track-card">
        <div class="track-head">
          <span class="track-round">Rodada ${track.round}</span>
          <span class="badge-2026">${track.month}</span>
        </div>
        <h3 class="track-gp">${track.gp}</h3>
        <p class="track-meta"><strong>Circuito:</strong> ${track.circuit}</p>
        <p class="track-meta"><strong>Cidade:</strong> ${track.city} ${track.flag}</p>
        <div class="calendar-chip">
          <i class="fa-regular fa-calendar"></i>
          <div>
            <p class="calendar-month">${track.month} 2026</p>
            <small>${track.date}</small>
          </div>
        </div>
        <button
          class="btn btn-primary track-detail-btn"
          data-round="${track.round}"
          data-audio="${audio}"
          style="margin-top:10px;"
          aria-label="Ver detalhes de ${track.gp}">
          Ver detalhes
        </button>
      </article>
    `;
  }).join("");

  els.tracksGrid.querySelectorAll(".track-detail-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const track = TRACKS_2026.find((item) => item.round === Number(button.dataset.round));
      if (track) openTrackModal(track, button);
    });
  });
}

function renderProducts() {
  els.productsGrid.innerHTML = PRODUCT_DATA.map((product) => {
    const priceText = money(product.price).replace("R$", "reais");
    const audio = `${product.name}. Preco ${priceText}. Produto disponivel nos tamanhos P, M, G e GG.`;
    return `
      <article class="card product-card">
        <div class="product-img-box">
          <img src="${product.image}" alt="Produto ${product.name}" loading="lazy" data-fallback="assets/products/camiseta-oficial-f1.svg">
        </div>
        <div class="team-head" style="margin-top:8px;">
          <h3 class="product-name">${product.name}</h3>
          <span class="badge-2026">2026</span>
        </div>
        <p class="product-price">${money(product.price)}</p>
        <button
          class="btn btn-primary product-detail-btn"
          data-product-id="${product.id}"
          data-audio="${audio}"
          aria-label="Ver detalhes do produto ${product.name}">
          Ver detalhes
        </button>
      </article>
    `;
  }).join("");

  setupImageFallbacks(els.productsGrid);

  els.productsGrid.querySelectorAll(".product-detail-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const product = PRODUCT_DATA.find((item) => item.id === button.dataset.productId);
      if (product) openProductModal(product, button);
    });
  });
}

function openModal(title, html, opener = null) {
  rememberTrigger(opener);
  els.modalTitle.textContent = title;
  els.modalBody.innerHTML = html;
  setupImageFallbacks(els.modalBody);
  els.modal.classList.add("active");
  els.modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  setFocusTrap(els.modalPanel);
  announce("Modal de detalhes aberto.", { forceVisual: true });
}

function closeModal() {
  els.modal.classList.remove("active");
  els.modal.setAttribute("aria-hidden", "true");
  els.modalBody.innerHTML = "";
  releaseFocusTrap();
  restoreFocus();
  if (!els.drawer.classList.contains("open") && !els.cartDrawer.classList.contains("open")) {
    document.body.classList.remove("no-scroll");
  }
  announce("Modal fechado.", { forceVisual: true });
}

function openTeamModal(team, opener) {
  openModal(team.name, `
    <p class="section-subtitle" style="text-align:left;margin:0 0 10px 0;">
      Use as abas para navegar entre Historia, Pilotos e Carro.
    </p>
    <div class="tabs">
      <button class="tab-btn active" data-tab="history">Historia</button>
      <button class="tab-btn" data-tab="drivers">Pilotos</button>
      <button class="tab-btn" data-tab="car">Carro e patrocinadores</button>
    </div>
    <div id="teamTabPanel" class="tab-panel"></div>
  `, opener);

  const panel = document.getElementById("teamTabPanel");
  const buttons = els.modalBody.querySelectorAll(".tab-btn");

  const renderHistory = () => {
    panel.innerHTML = team.history.map((paragraph) => `<p>${paragraph}</p>`).join("");
    announce(`Historia da equipe ${team.name} exibida.`, { forceVisual: true });
  };

  const renderDriversTab = () => {
    const drivers = team.drivers.map((id) => byDriverId(id)).filter(Boolean);
    panel.innerHTML = `
      <div class="modal-drivers">
        ${drivers.map((driver) => `
          <article class="modal-driver-card">
            <img src="${driver.image}" alt="Foto de ${driver.name}" loading="lazy" data-fallback="assets/drivers/lando-norris.svg">
            <div class="modal-driver-body">
              <strong>${driver.name}</strong>
              <p>#${driver.number} - ${driver.flag} ${driver.nationality}</p>
              <p>${driver.bio}</p>
            </div>
          </article>
        `).join("")}
      </div>
    `;
    setupImageFallbacks(panel);
    if (team.id === "red-bull-racing") {
      announce(
        `Aba de pilotos da equipe ${team.name} exibida. Pilotos: ${drivers.map((driver) => driver.name).join(" e ")}. Papaparam, Max Verstappen.`,
        { forceVisual: true }
      );
      playMaxVerstappenChantAfterSpeech();
      return;
    }
    announce(`Aba de pilotos da equipe ${team.name} exibida.`, { forceVisual: true });
  };

  const renderCarTab = () => {
    panel.innerHTML = `
      <div class="car-layout">
        <div class="car-photo">
          <img src="${team.carImage}" alt="Carro 2026 da equipe ${team.name}" loading="lazy" data-fallback="assets/cars/mclaren-car.svg">
        </div>
        <div>
          <p><strong>Carro:</strong> ${team.carName}</p>
          <p><strong>Cor principal:</strong> ${team.color}</p>
          <p><strong>Base:</strong> ${team.base}</p>
          <h4 style="margin:8px 0;">Patrocinadores principais</h4>
          <div class="sponsor-tags">${team.sponsors.map((sponsor) => `<span>${sponsor}</span>`).join("")}</div>
        </div>
      </div>
    `;
    setupImageFallbacks(panel);
    announce(`Aba de carro e patrocinadores da equipe ${team.name} exibida.`, { forceVisual: true });
  };

  const renderTab = (tabName) => {
    if (tabName === "history") renderHistory();
    if (tabName === "drivers") renderDriversTab();
    if (tabName === "car") renderCarTab();
  };

  renderTab("history");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderTab(button.dataset.tab);
      if (state.accessibility.mode === "visual") {
        speakChunked(`Aba ${button.textContent} selecionada.`);
      }
    });
  });
}

function openTrackModal(track, opener) {
  openModal(track.gp, `
    <div class="track-modal">
      <div class="track-calendar-card">
        <i class="fa-regular fa-calendar-days"></i>
        <div>
          <strong>${track.month} 2026</strong>
          <p>${track.date}</p>
        </div>
      </div>
      <div class="track-specs">
        <div><strong>Pais:</strong> ${track.country} ${track.flag}</div>
        <div><strong>Cidade:</strong> ${track.city}</div>
        <div><strong>Circuito:</strong> ${track.circuit}</div>
        <div><strong>Comprimento:</strong> ${track.length}</div>
        <div><strong>Voltas:</strong> ${track.laps}</div>
        <div><strong>Curvas:</strong> ${track.turns}</div>
        <div><strong>Volta mais rapida:</strong> ${track.lapRecord}</div>
        <div><strong>Data da corrida:</strong> ${track.date}</div>
        <div><strong>Curiosidade:</strong> ${track.curiosity}</div>
        <div><strong>Descricao do tracado:</strong> ${track.layoutDescription}</div>
      </div>
      <div class="track-layout">
        <img src="${track.layout}" alt="Layout do circuito ${track.circuit}" loading="lazy" data-fallback="assets/tracks/interlagos-layout.svg">
      </div>
    </div>
  `, opener);

  announce(`Detalhes do ${track.gp} abertos. ${track.layoutDescription}`, { forceVisual: true });
}

function openProductModal(product, opener) {
  state.selectedProduct = product;
  state.selectedSize = null;

  openModal(product.name, `
    <div class="product-modal">
      <div class="product-modal-img">
        <img src="${product.image}" alt="Imagem ampliada de ${product.name}" loading="lazy" data-fallback="assets/products/camiseta-oficial-f1.svg">
      </div>
      <div>
        <p><strong>Produto:</strong> ${product.name}</p>
        <p><strong>Preco:</strong> ${money(product.price)}</p>
        <p style="margin-top:10px;"><strong>Tamanho:</strong></p>
        <div id="sizeOptions" class="size-options">
          ${["P", "M", "G", "GG"].map((size) => `<button class="size-btn" data-size="${size}" aria-label="Selecionar tamanho ${size}">${size}</button>`).join("")}
        </div>
        <button id="addCartBtn" class="btn btn-primary add-cart-btn" aria-label="Adicionar ao carrinho">
          <i class="fa-solid fa-cart-plus"></i> Adicionar ao carrinho
        </button>
        <p id="sizeHint" style="margin-top:8px;color:var(--text-muted);">Selecione um tamanho para continuar.</p>
      </div>
    </div>
  `, opener);

  const sizeButtons = els.modalBody.querySelectorAll(".size-btn");
  const addCartBtn = document.getElementById("addCartBtn");
  const hint = document.getElementById("sizeHint");

  sizeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      sizeButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      state.selectedSize = button.dataset.size;
      hint.textContent = `Tamanho selecionado: ${state.selectedSize}`;
      announce(`Tamanho ${state.selectedSize} selecionado.`, { forceVisual: true });
    });
  });

  addCartBtn.addEventListener("click", () => {
    if (!state.selectedSize) {
      hint.textContent = "Escolha P, M, G ou GG.";
      announce("Selecione um tamanho antes de adicionar ao carrinho.", { forceVisual: true });
      return;
    }
    addCartBtn.classList.add("shake");
    setTimeout(() => addCartBtn.classList.remove("shake"), 360);
    addToCart(product, state.selectedSize);
  });
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    state.cart = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(state.cart)) state.cart = [];
  } catch {
    state.cart = [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
}

function cartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartTotal() {
  return state.cart.reduce((sum, item) => sum + item.qty * item.price, 0);
}

function pulseCartFab() {
  els.cartFab.classList.remove("bump");
  els.cartCount.classList.remove("pulse");
  requestAnimationFrame(() => {
    els.cartFab.classList.add("bump");
    els.cartCount.classList.add("pulse");
  });
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-6px)";
  }, 1800);
  setTimeout(() => toast.remove(), 2300);
}

function showCartFlagAnimation() {
  const flag = document.createElement("div");
  flag.className = "cart-flag-animation";
  flag.innerHTML = "&#127937;";
  document.body.appendChild(flag);
  setTimeout(() => flag.remove(), 1500);
}

function addToCart(product, size) {
  const key = `${product.id}-${size}`;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: product.id,
      name: product.name,
      size,
      price: product.price,
      qty: 1
    });
  }
  saveCart();
  renderCart();
  pulseCartFab();
  showCartFlagAnimation();
  showToast("Produto adicionado ao carrinho!");
  announce(`Produto ${product.name} adicionado ao carrinho.`, { forceVisual: true });
}

function removeFromCart(key) {
  state.cart = state.cart.filter((item) => item.key !== key);
  saveCart();
  renderCart();
  announce("Item removido do carrinho.", { forceVisual: true });
}

function renderCart() {
  els.cartCount.textContent = String(cartCount());
  els.cartSubtotal.textContent = money(cartTotal());
  els.cartFab.setAttribute("aria-label", `Abrir carrinho com ${cartCount()} itens`);

  if (!state.cart.length) {
    els.cartItems.innerHTML = `<div class="cart-empty">Seu carrinho esta vazio.</div>`;
    els.checkoutBtn.disabled = true;
    els.checkoutBtn.style.opacity = "0.6";
    return;
  }

  els.checkoutBtn.disabled = false;
  els.checkoutBtn.style.opacity = "1";

  els.cartItems.innerHTML = state.cart.map((item) => `
    <article class="cart-item">
      <div class="cart-item-top">
        <strong>${item.name}</strong>
        <button class="remove-item-btn" data-remove="${item.key}" aria-label="Remover ${item.name}">Remover</button>
      </div>
      <p>Tamanho: ${item.size}</p>
      <p>Quantidade: ${item.qty}</p>
      <p>Preco: ${money(item.qty * item.price)}</p>
    </article>
  `).join("");

  els.cartItems.querySelectorAll(".remove-item-btn").forEach((button) => {
    button.addEventListener("click", () => removeFromCart(button.dataset.remove));
  });
}

function openCartDrawer() {
  rememberTrigger(els.cartFab);
  els.cartDrawer.classList.add("open");
  els.cartBackdrop.classList.add("active");
  document.body.classList.add("no-scroll");
  els.cartFab.setAttribute("aria-expanded", "true");
  setFocusTrap(els.cartDrawer);
  announce("Carrinho aberto.", { forceVisual: true });
}

function closeCartDrawer() {
  els.cartDrawer.classList.remove("open");
  els.cartBackdrop.classList.remove("active");
  els.cartFab.setAttribute("aria-expanded", "false");
  releaseFocusTrap();
  restoreFocus();
  if (!els.modal.classList.contains("active") && !els.drawer.classList.contains("open")) {
    document.body.classList.remove("no-scroll");
  }
}

function initCart() {
  els.cartFab.addEventListener("click", openCartDrawer);
  els.cartClose.addEventListener("click", closeCartDrawer);
  els.cartBackdrop.addEventListener("click", closeCartDrawer);

  els.checkoutBtn.addEventListener("click", () => {
    if (!state.cart.length) return;
    openModal("Compra Finalizada", `
      <div style="text-align:center;padding:18px 10px;">
        <i class="fa-solid fa-flag-checkered" style="font-size:2rem;color:var(--accent);"></i>
        <p><strong>Pedido enviado com sucesso!</strong></p>
        <p>Obrigado por comprar na Loja Oficial F1 2026.</p>
      </div>
    `, els.checkoutBtn);
    state.cart = [];
    saveCart();
    renderCart();
    closeCartDrawer();
    announce("Compra finalizada com sucesso.", { forceVisual: true });
  });
}

function initModal() {
  els.modalClose.addEventListener("click", closeModal);
  els.modal.addEventListener("click", (event) => {
    if (event.target === els.modal) closeModal();
  });
}

function initGlobalEsc() {
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (els.modal.classList.contains("active")) closeModal();
    if (els.drawer.classList.contains("open")) closeDrawer();
    if (els.cartDrawer.classList.contains("open")) closeCartDrawer();
    if (els.a11yPanel.classList.contains("open")) closeA11yPanel();
  });
}

function initQRCode() {
  const target = document.getElementById("qrcode");
  if (!target || typeof QRCode === "undefined") return;
  target.innerHTML = "";
  new QRCode(target, {
    text: "https://wa.me/5519999999999",
    width: 170,
    height: 170,
    colorDark: "#e10600",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
}

function initContactForm() {
  els.contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!els.contactForm.checkValidity()) {
      els.formStatus.textContent = "Preencha todos os campos corretamente.";
      announce("Formulario incompleto. Verifique os campos obrigatorios.", { forceVisual: true });
      return;
    }

    els.submitBtn.disabled = true;
    els.submitBtn.textContent = "Enviando...";
    els.formStatus.textContent = "Processando sua mensagem...";
    announce("Envio em processamento.", { forceVisual: true });

    setTimeout(() => {
      els.submitBtn.disabled = false;
      els.submitBtn.textContent = "Enviar";
      els.formStatus.textContent = "Mensagem enviada com sucesso.";
      els.contactForm.reset();
      announce("Mensagem enviada com sucesso.", { forceVisual: true });
    }, 1500);
  });
}

function initNavAudio() {
  document.querySelectorAll(".desktop-nav a, .drawer-link").forEach((link) => {
    link.addEventListener("click", () => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      const heading = target.querySelector(".section-title, h1");
      if (heading) {
        announce(`Navegando para ${heading.textContent}.`, { forceVisual: true });
      }
    });
  });
}

function initAudioAttributes() {
  document.body.addEventListener("click", (event) => {
    const target = event.target.closest("[data-audio]");
    if (!target) return;
    if (state.accessibility.mode === "visual") {
      speakChunked(target.dataset.audio || "");
    }
  });
}

function initThemeToggle() {
  els.themeToggle.addEventListener("click", toggleTheme);
}

function bootstrap() {
  bindLogoFallbacks();
  applySavedTheme();
  loadA11ySettings();
  applyA11yState(false);

  initMarquee();
  initDrawer();
  initA11yPanel();
  initModal();
  initGlobalEsc();
  initThemeToggle();
  initNavAudio();
  initAudioAttributes();

  renderTeams();
  renderTracks();
  renderProducts();
  renderLegends();
  loadCart();
  renderCart();
  initCart();
  initQRCode();
  initContactForm();

  if (!initOnboardingFlow()) {
    startSplashFlow();
  }
}

bootstrap();
