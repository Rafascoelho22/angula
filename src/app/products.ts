export interface Produto {
  id: number;
  nome: string;
  descricao: string;
}

export const produtos: Produto[] = [
  {
    id: 1,
    nome: 'Laranja',
    descricao: 'A laranja é uma fruta rica em vitamina C, essencial para fortalecer o sistema imunológico e ajudar na prevenção de doenças, além de conter fibras que auxiliam no bom funcionamento do intestino e no controle do colesterol. Também é fonte de antioxidantes, que combatem o envelhecimento precoce das células, e de potássio, importante para a saúde do coração e dos músculos. Com baixo teor calórico e alto poder de hidratação, a laranja é uma opção saudável para o consumo diário, especialmente quando ingerida in natura.'
  },
  {
    id: 2,
    nome: 'Maçã',
    descricao: 'A maçã é uma fruta rica em fibras, vitaminas e minerais, conhecida por seus benefícios à saúde digestiva e cardiovascular. Contém pectina, que ajuda a reduzir o colesterol ruim, e antioxidantes como a quercetina, que protegem as células contra danos. É uma excelente fonte de vitamina C e potássio, contribuindo para a saúde dos ossos e músculos. Baixo teor calórico, ideal para dietas de controle de peso.'
  },
  {
    id: 3,
    nome: 'Banana',
    descricao: 'A banana é uma fruta energética, rica em carboidratos complexos, potássio e vitamina B6. O potássio ajuda no controle da pressão arterial e na função muscular, enquanto a vitamina B6 é essencial para o metabolismo de proteínas e produção de neurotransmissores. Também contém triptofano, precursor da serotonina, ajudando no humor e sono. É uma opção prática e saudável para lanches.'
  },
  {
    id: 4,
    nome: 'Abacaxi',
    descricao: 'O abacaxi é uma fruta tropical rica em vitamina C, manganês e bromelina, uma enzima que auxilia na digestão de proteínas. A bromelina tem propriedades anti-inflamatórias e pode ajudar na redução de inchaços. Também contém fibras e antioxidantes, contribuindo para a saúde intestinal e proteção celular. Baixo em calorias, é uma fruta refrescante e hidratante.'
  },
  {
    id: 5,
    nome: 'Morango',
    descricao: 'O morango é uma fruta vermelha rica em vitamina C, manganês e antioxidantes como antocianinas. Esses compostos ajudam a combater o estresse oxidativo, fortalecem o sistema imunológico e podem reduzir o risco de doenças crônicas. Também contém fibras e folato, benéficos para a saúde cardiovascular e digestiva. Baixo teor calórico, perfeito para sobremesas saudáveis.'
  }
];