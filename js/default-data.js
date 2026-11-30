const OPUDIM_DEFAULT_DATA = {
  version: 1,
  settings: {
    name: "O! Pudim",
    tagline: "Um pedacinho de felicidade em cada colherada",
    logo: "products/logo.png",
    banner: "products/protein.png",
    sobreImage: "products/lotus.png",
    whatsapp: "553791194019",
    instagram: "https://www.instagram.com/opudimgold",
    instagramUser: "@opudimgold",
    facebook: "",
    email: "ana@pudins.com",
    address: "Lagoa da Prata — MG",
    hours: "Segunda a sábado, das 9h às 18h",
    heroBadge: "Pudins artesanais · Lagoa da Prata — MG",
    sobreText1: "A O! Pudim nasceu em Lagoa da Prata, Minas Gerais, com fé, gratidão e o desejo de transformar doces momentos em experiências especiais. Em cada etapa, buscamos honrar a Deus com dedicação, cuidado e amor pelo que fazemos.",
    sobreText2: "Preparamos nossas receitas artesanalmente, com ingredientes selecionados e atenção a cada detalhe — do sabor à apresentação. Do pudim tradicional às criações da estação, cada delícia é feita para encantar, compartilhar e adoçar bons momentos.",
    sobreText3: "Que cada criação leve consigo um pouco do nosso carinho e da nossa fé. Para a honra e a glória de Deus.",
    whatsappMessage: "Olá! Gostaria de fazer um pedido.",
    hidePrices: true,
    showNatal: true
  },
  auth: {
    email: "ana@pudins.com",
    password: "pudim123"
  },
  categories: [
    { id: "cat-copo", name: "Copos", slug: "copos" },
    { id: "cat-trad", name: "Tradicionais", slug: "tradicionais" },
    { id: "cat-choc", name: "Chocolates", slug: "chocolates" },
    { id: "cat-esp", name: "Especiais", slug: "especiais" },
    { id: "cat-fru", name: "Frutas", slug: "frutas" },
    { id: "cat-edi", name: "Edições especiais", slug: "edicoes-especiais" }
  ],
  products: [
    { id: "p-natal", name: "Pudim Tradicional Família", description: "Edição de Natal. Pudim tradicional de 1,1 kg, serve até 10 pessoas. Vai em bag térmica presenteável e cartão de papel-semente.", price: 65, categoryId: "cat-edi", image: "products/natal-familia.png", featured: true, slug: "pudim-tradicional-familia-natal", bestSeller: true, active: true },
    { id: "p-joao", name: "Que ele cresça e eu diminua", description: "Copo especial com a mensagem de João 3:30. Cremoso, com calda de caramelo e tampa dourada.", price: 12, categoryId: "cat-copo", image: "products/joao-330.png", featured: true, slug: "que-ele-cresca-e-eu-diminua", bestSeller: true, active: true },
    { id: "p-trem", name: "Trem bão de Minas", description: "Edição mineira, no copo, com calda de caramelo. Sabor da casa com sotaque de Minas.", price: 12, categoryId: "cat-copo", image: "products/trem-bao.png", featured: true, slug: "trem-bao-de-minas", bestSeller: true, active: true },
    { id: "p-protein", name: "Pudim zero açúcar | Proteico", description: "Zero adição de açúcares, 19g de proteína e whey. Rico em proteínas e cálcio.", price: 14, categoryId: "cat-copo", image: "products/protein.png", featured: true, slug: "pudim-zero-acucar-proteico", bestSeller: true, active: true },
    { id: "p-zero-1100", name: "Pudim Zero açúcar | Proteico 1,1L", description: "Pudim inteiro de 1,1 L, zero adição de açúcares e proteico. Serve até 10 pessoas.", price: 80, categoryId: "cat-trad", image: "products/pudim-zero-proteico-1100ml.jpg", featured: true, slug: "pudim-zero-acucar-proteico-1100ml", bestSeller: true, active: true },
    { id: "p-trad", name: "IceDim", description: "O clássico O! Pudim em versão gelada, cremosa e irresistível.", price: 8, categoryId: "cat-trad", image: "products/icedim.png", featured: true, slug: "icedim", bestSeller: true, active: true },
    { id: "p-choc", name: "Picolé ChocoBiscuit", description: "Cacau intenso, textura aveludada e um toque de biscoito.", price: 9, categoryId: "cat-choc", image: "products/chocolate-biscoito.png", featured: true, slug: "picole-chocobiscuit", bestSeller: true, active: true },
    { id: "p-ninho", name: "Picolé Camafeu", description: "Cobertura de chocolate branco com nozes sobre o cremoso pudim de leite Ninho.", price: 9.5, promoActive: true, promoPrice: 8.5, categoryId: "cat-trad", image: "products/nozes.png", featured: true, slug: "picole-camafeu", bestSeller: true, active: true },
    { id: "p-coco", name: "Picolé Romeu & Julieta", description: "Goiabada e queijo com cobertura de chocolate branco. A dupla clássica em versão picolé.", price: 9, categoryId: "cat-trad", image: "products/caju-goiabada.png", featured: false, slug: "picole-romeu-julieta", active: true },
    { id: "p-morango", name: "Picolé Morango Cravejado", description: "Chocolate branco e morango em pedaços. Leve, bonito e viciante.", price: 10, categoryId: "cat-fru", image: "products/morango.png", featured: true, slug: "picole-morango-cravejado", bestSeller: true, active: true },
    { id: "p-ferrero", name: "Picolé Ferrero Gold", description: "Chocolate, avelã e folha dourada. Uma edição para ocasiões especiais.", price: 16, categoryId: "cat-edi", image: "products/ferrero-gold.png", featured: true, slug: "picole-ferrero-gold", bestSeller: true, active: true },
    { id: "p-maracuja", name: "Gelato de Maracujá", description: "Cremoso, cítrico e feito com polpa selecionada.", price: 14, categoryId: "cat-fru", image: "products/maracuja.png", featured: false, slug: "gelato-maracuja", active: true },
    { id: "p-lotus", name: "Picolé Lótus | Biscoff", description: "Biscoito caramelizado e recheio cremoso. Irresistível do primeiro ao último mordisco.", price: 12, categoryId: "cat-esp", image: "products/lotus.png", featured: true, slug: "picole-lotus-biscoff", bestSeller: true, active: true },
    { id: "p-secas", name: "Gelato Frutas Vermelhas", description: "Creme suave com frutas vermelhas e um toque artesanal.", price: 14, categoryId: "cat-fru", image: "products/frutas-secas.png", featured: false, slug: "gelato-frutas-vermelhas", active: true },
    { id: "p-donut", name: "Picolé de pudim", description: "Formato donut, cobertura de chocolate e crocante por cima.", price: 13, categoryId: "cat-choc", image: "products/donut.png", featured: false, slug: "picole-de-pudim", active: true },
    { id: "p-vermelhas", name: "Picolé Frutas Vermelhas", description: "Morango, blueberry e calda vermelha em uma picolé de festa.", price: 12, categoryId: "cat-fru", image: "products/frutas-vermelhas.png", featured: false, slug: "picole-frutas-vermelhas", active: true },
    { id: "p-avela", name: "Picolé meio amargo com caramelo salgado e castanha de caju", description: "Chocolate meio amargo, caramelo salgado e castanha de caju.", price: 13, categoryId: "cat-choc", image: "products/avela.png", featured: false, slug: "picole-meio-amargo-caramelo-salgado-castanha-caju", active: true },
    { id: "p-caramelo", name: "Picolé doce de leite argentino", description: "Doce de leite argentino cremoso e intenso, com cobertura de chocolate.", price: 12, promoActive: true, promoPrice: 10.9, categoryId: "cat-esp", image: "products/caramelo-salgado.png", featured: false, slug: "picole-doce-de-leite-argentino", active: true }
  ],
  gallery: [
    "products/natal-familia.png",
    "products/joao-330.png",
    "products/trem-bao.png",
    "products/protein.png",
    "products/morango.png",
    "products/lotus.png",
    "products/ferrero-gold.png",
    "products/maracuja.png",
    "products/icedim.png",
    "products/donut.png",
    "products/frutas-vermelhas.png",
    "products/avela.png"
  ],
  reviews: [
    { id: "r1", author: "Camila Ferreira", text: "O pudim tradicional é o melhor que já comi. Cremoso, no ponto, e a apresentação é linda.", rating: 5 },
    { id: "r2", author: "Rafael Mendes", text: "Pedi a picolé Lotus para um aniversário. Todo mundo perguntou de onde era.", rating: 5 },
    { id: "r3", author: "Juliana Costa", text: "Atendimento rápido no WhatsApp e o gelato de maracujá é viciante.", rating: 5 },
    { id: "r4", author: "Bruno Almeida", text: "A edição Ferrero Gold vale cada centavo. Parece presente.", rating: 4 }
  ],
  partners: {
    pudins: [
      { name: "Restaurante do Taioba", logo: "products/partners/taioba.png" },
      { name: "Supermercados Joãozinho", logo: "products/partners/joaozinho.png" },
      { name: "Supermercado Temmax", logo: "products/partners/temmax.png" },
      { name: ".7 Express", logo: "products/partners/express-7.png" },
      { name: "Fazenda Burguer", logo: "products/partners/fazenda-burguer.png" }
    ],
    gelatos: [
      { name: "Restaurante do Taioba", logo: "products/partners/taioba.png" },
      { name: ".7 Express", logo: "products/partners/express-7.png" }
    ]
  },
  clients: [],
  orders: [],
  finance: []
};
