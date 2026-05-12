/*
 * Dados oficiais do quiz.
 * Cada pergunta possui as mesmas respostas corretas em todos os modos.
 * As alternativas erradas mudam para ajustar a dificuldade.
 */
const QUESTIONS = [
  {
    id: 1,
    texto: "Qual é o nome da nossa cidade?",
    imagem: "assets/images/pergunta-01.png",
    correta: "Brusque",
    alternativas: {
      facil: ["Brusque", "Cidade do Sorvete", "Planeta Azul"],
      medio: ["Brusque", "Blumenau", "Itajaí"],
      dificil: ["Brusque", "Guabiruba", "Botuverá"]
    }
  },
  {
    id: 2,
    texto: "Muitas tradições de Brusque vieram de qual lugar?",
    imagem: "assets/images/pergunta-02.png",
    correta: "Da Europa",
    alternativas: {
      facil: ["Da Europa", "Da Lua", "Do fundo do mar"],
      medio: ["Da Europa", "Da praia", "Da floresta"],
      dificil: ["Da Europa", "Da América do Sul", "Da África"]
    }
  },
  {
    id: 3,
    texto: "Brusque fica em qual país?",
    imagem: "assets/images/pergunta-03.png",
    correta: "Brasil",
    alternativas: {
      facil: ["Brasil", "Reino dos Doces", "Planeta Marte"],
      medio: ["Brasil", "Argentina", "Chile"],
      dificil: ["Brasil", "Uruguai", "Paraguai"]
    }
  },
  {
    id: 4,
    texto: "Qual é o nome da principal festa de Brusque?",
    imagem: "assets/images/pergunta-04.png",
    correta: "Fenarreco",
    alternativas: {
      facil: ["Fenarreco", "Festa do Pijama", "Dia do Balão"],
      medio: ["Fenarreco", "Festa Junina", "Carnaval"],
      dificil: ["Fenarreco", "Oktoberfest", "Marejada"]
    }
  },
  {
    id: 5,
    texto: "O nome \"Fenarreco\" lembra qual animal?",
    imagem: "assets/images/pergunta-05.png",
    correta: "Marreco",
    alternativas: {
      facil: ["Marreco", "Dinossauro", "Elefante"],
      medio: ["Marreco", "Galinha", "Pato"],
      dificil: ["Marreco", "Ganso", "Peru"]
    }
  },
  {
    id: 6,
    texto: "As músicas das festas em Brusque são:",
    imagem: "assets/images/pergunta-06.png",
    correta: "Alegres e divertidas",
    alternativas: {
      facil: ["Alegres e divertidas", "Muito dorminhocas", "Sem som nenhum"],
      medio: ["Alegres e divertidas", "Lentas e tristes", "Bem baixinho"],
      dificil: ["Alegres e divertidas", "Calmas e paradas", "Sérias e silenciosas"]
    }
  },
  {
    id: 7,
    texto: "Em Brusque, existem desfiles?",
    imagem: "assets/images/pergunta-07.png",
    correta: "Sim",
    alternativas: {
      facil: ["Sim", "Não, só foguetes", "Só dentro da geladeira"],
      medio: ["Sim", "Não", "Só em desenhos"],
      dificil: ["Sim", "Não", "Apenas em outras cidades"]
    }
  },
  {
    id: 8,
    texto: "Qual o animal que mais tem na beira rio?",
    imagem: "assets/images/pergunta-08.png",
    correta: "Capivara",
    alternativas: {
      facil: ["Capivara", "Girafa", "Leão"],
      medio: ["Capivara", "Cachorro", "Gato"],
      dificil: ["Capivara", "Lontra", "Cutia"]
    }
  },
  {
    id: 9,
    texto: "A cidade de Brusque tem um time de futebol?",
    imagem: "assets/images/pergunta-09.png",
    correta: "Sim, o nome é Brusque e eles possuem um estádio.",
    alternativas: {
      facil: [
        "Sim, o nome é Brusque e eles possuem um estádio.",
        "Não, só jogam bolinha de sabão.",
        "Sim, mas é um time de robôs."
      ],
      medio: [
        "Sim, o nome é Brusque e eles possuem um estádio.",
        "Não tem time de futebol.",
        "Tem só um time de vôlei."
      ],
      dificil: [
        "Sim, o nome é Brusque e eles possuem um estádio.",
        "Sim, mas o time se chama Azambuja.",
        "Sim, mas não possui estádio."
      ]
    }
  },
  {
    id: 10,
    texto: "Brusque tem um lugar que abriga diversos animais, qual o nome desse lugar?",
    imagem: "assets/images/pergunta-10.png",
    correta: "Zoológico ZooBotânico",
    alternativas: {
      facil: ["Zoológico ZooBotânico", "Castelo de Chocolate", "Casa das Nuvens"],
      medio: ["Zoológico ZooBotânico", "Museu da Azambuja", "Praça Barão"],
      dificil: ["Zoológico ZooBotânico", "Parque das Esculturas", "Santuário de Azambuja"]
    }
  },
  {
    id: 11,
    texto: "Em Brusque tem um grande parque chamado:",
    imagem: "assets/images/pergunta-11.png",
    correta: "Parque das Esculturas",
    alternativas: {
      facil: ["Parque das Esculturas", "Parque dos Pirulitos", "Parque do Arco-Íris"],
      medio: ["Parque das Esculturas", "Parque Central", "Parque da Praia"],
      dificil: ["Parque das Esculturas", "Parque Leopoldo Moritz", "Parque Zoobotânico"]
    }
  },
  {
    id: 12,
    texto: "Qual o nome desse lugar em Brusque?",
    imagem: "assets/images/pergunta-12.png",
    correta: "Igreja Matriz",
    alternativas: {
      facil: ["Igreja Matriz", "Casa do Bolo", "Estação Espacial"],
      medio: ["Igreja Matriz", "Escola", "Mercado"],
      dificil: ["Igreja Matriz", "Santuário de Azambuja", "Prefeitura"]
    }
  },
  {
    id: 13,
    texto: "Em Brusque tem muitos:",
    imagem: "assets/images/pergunta-13.png",
    correta: "Rios e natureza",
    alternativas: {
      facil: ["Rios e natureza", "Vulcões de brigadeiro", "Montanhas de algodão"],
      medio: ["Rios e natureza", "Praias e coqueiros", "Desertos e areia"],
      dificil: ["Rios e natureza", "Ruas e prédios", "Fábricas e lojas"]
    }
  },
  {
    id: 14,
    texto: "Em Brusque de vez em quando tem:",
    imagem: "assets/images/pergunta-14.png",
    correta: "Enchentes",
    alternativas: {
      facil: ["Enchentes", "Neve colorida", "Chuva de pipoca"],
      medio: ["Enchentes", "Terremotos", "Furacões"],
      dificil: ["Enchentes", "Alagamentos pequenos", "Dias de muito sol"]
    }
  },
  {
    id: 15,
    texto: "Conhecer a história da cidade é importante porque?",
    imagem: "assets/images/pergunta-15.png",
    correta: "Ajuda a entender onde vivemos",
    alternativas: {
      facil: ["Ajuda a entender onde vivemos", "Faz o sapato voar", "Transforma lápis em bolo"],
      medio: ["Ajuda a entender onde vivemos", "Serve só para decorar nomes", "Não muda nada"],
      dificil: ["Ajuda a entender onde vivemos", "Ajuda só a contar carros", "Serve apenas para adultos"]
    }
  }
];

window.QUIZ_QUESTIONS = QUESTIONS;
