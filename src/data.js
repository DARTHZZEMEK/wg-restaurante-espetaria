export const BUSINESS = {
  name: 'WG Restaurante e Espetaria',
  shortName: 'WG Espetaria',
  neighborhood: 'Cidade Boa Vista · Suzano - SP',
  tagline: 'Almoço caseiro bem temperado todos os dias e espetinhos na brasa feitos na hora.',
  heroImage: '/images/hero-wg.webp',
  address: 'Av. Katsutoshi Naito — Cidade Boa Vista, Suzano - SP (CEP 08693-495)',
  mapsUrl:
    'https://www.google.com/maps/place/Wg+Restaurante+e+Espetaria/@-23.5040958,-46.3262666,15z/data=!4m14!1m5!2m4!1sRestaurantes!5m1!6sgcid:barbecue_restaurant!6e5!3m7!1s0x94ce7b0028789dcf:0xda3223313a06a1ac!8m2!3d-23.5040958!4d-46.3082422',
  hoursText: 'Todos os dias · 08h às 20h',
  openHour: 8,
  closeHour: 20,
  rating: '4,4',
  // WhatsApp de demonstração (substituir pelo número oficial do WG Restaurante e Espetaria na ativação)
  whatsapp: '5511977044976',
  orderTypes: [
    { id: 'mesa', label: 'Na mesa' },
    { id: 'retirada', label: 'Retirada' },
    { id: 'delivery', label: 'Entrega' },
  ],
  payments: ['Pix', 'Crédito', 'Débito', 'NFC', 'Dinheiro'],
  highlights: [
    'Espetinhos na brasa a R$ 8,00 com farofa, vinagrete e molho da casa',
    'Almoço e jantar caseiro feito na hora por R$ 22,00 (salão ou marmitex)',
    'Baião de Dois, Costela Cozida e Feijoada muito elogiados pelos clientes',
  ],
}

export const CATEGORIES = [
  { id: 'espetinhos', name: 'Espetinhos (R$ 8)', subtitle: 'Assados na brasa na hora · acompanham farofa, vinagrete e molho' },
  { id: 'jantinha', name: 'Jantinha', subtitle: 'Refeição completa com espeto na brasa, arroz soltinho, farofa e vinagrete' },
  { id: 'especiais', name: 'Especiais da Casa', subtitle: 'Receitas tradicionais bem temperadas e muito elogiadas pelos clientes' },
  { id: 'pratos', name: 'Almoço & Jantar', subtitle: 'Pratos feitos fartos ou marmitex caprichada · R$ 22,00' },
  { id: 'bebidas', name: 'Bebidas', subtitle: 'Cerveja trincando, refrigerantes, sucos naturais e água' },
]

export const FEATURED_IDS = ['esp-carne', 'jantinha-completa', 'baiao', 'costela']
export const CROSS_SELL_DRINK_IDS = ['refri', 'suco', 'heineken', 'agua']

const PONTO_CARNE = {
  id: 'ponto',
  label: 'Ponto da carne',
  hint: 'Escolha 1',
  type: 'single',
  defaults: [0],
  choices: [
    { label: 'Ao ponto', delta: 0 },
    { label: 'Bem passado', delta: 0 },
    { label: 'Mal passado', delta: 0 },
  ],
}

const ESPETO_EXTRAS = {
  id: 'acompanhamentos',
  label: 'Acompanhamentos inclusos',
  hint: 'Grátis · desmarque para retirar',
  type: 'multi',
  defaults: [0, 1, 2],
  choices: [
    { label: 'Farofa', delta: 0 },
    { label: 'Vinagrete', delta: 0 },
    { label: 'Molho da casa', delta: 0 },
  ],
}

const QUEIJO_OPCOES = {
  id: 'finalizacao',
  label: 'Finalização na brasa',
  hint: 'Escolha 1',
  type: 'single',
  defaults: [0],
  choices: [
    { label: 'Dourado com orégano', delta: 0 },
    { label: 'Tradicional puro', delta: 0 },
    { label: 'Com fio de melaço', delta: 0 },
  ],
}

const PAO_ALHO_OPCOES = {
  id: 'ponto-pao',
  label: 'Ponto na brasa',
  hint: 'Escolha 1',
  type: 'single',
  defaults: [0],
  choices: [
    { label: 'Dourado e crocante', delta: 0 },
    { label: 'Macio e cremoso', delta: 0 },
  ],
}

const JANTINHA_ESPETO = {
  id: 'espeto',
  label: 'Escolha o espeto da jantinha',
  hint: 'Obrigatório',
  type: 'single',
  defaults: [0],
  choices: [
    { label: 'Espeto Misto', delta: 0 },
    { label: 'Espeto de Carne', delta: 0 },
    { label: 'Espeto Medalhão c/ Bacon', delta: 0 },
    { label: 'Espeto de Linguiça', delta: 0 },
    { label: 'Espeto de Tulipa', delta: 0 },
    { label: 'Espeto de Kafta', delta: 0 },
  ],
}

const JANTINHA_ADICIONAIS = {
  id: 'adicionais-jantinha',
  label: 'Turbinar sua jantinha',
  hint: 'Opcional · pago',
  type: 'multi',
  defaults: [],
  choices: [
    { label: '+ 1 Espeto extra na brasa', delta: 8 },
    { label: '+ Pão de alho na brasa', delta: 8 },
    { label: '+ Queijo coalho na brasa', delta: 8 },
  ],
}

const PRATO_MODO = {
  id: 'preparo',
  label: 'Como prefere servir?',
  hint: 'Escolha 1',
  type: 'single',
  defaults: [0],
  choices: [
    { label: 'Prato no salão', delta: 0 },
    { label: 'Marmitex para viagem', delta: 0 },
  ],
}

const PRATO_PREFERENCIAS = {
  id: 'preferencias-prato',
  label: 'Preferências do prato',
  hint: 'Grátis',
  type: 'multi',
  defaults: [],
  choices: [
    { label: 'Pimenta da casa à parte', delta: 0 },
    { label: 'Sem cebola', delta: 0 },
  ],
}

const PRATO_ADICIONAIS = {
  id: 'extras-prato',
  label: 'Turbine seu prato',
  hint: 'Opcional · pago',
  type: 'multi',
  defaults: [],
  choices: [
    { label: 'Ovo frito na hora', delta: 3 },
    { label: '1 Espeto na brasa', delta: 8 },
  ],
}

export const ITEMS = [
  // --- ESPETINHOS (R$ 8,00) ---
  {
    id: 'esp-carne',
    category: 'espetinhos',
    name: 'Espeto de Carne',
    price: 8,
    image: '/images/esp-carne.webp',
    desc: 'Cubos suculentos de carne bovina na brasa com farofa, vinagrete e molho da casa',
    tag: 'Mais pedido',
    options: [PONTO_CARNE, ESPETO_EXTRAS],
  },
  {
    id: 'esp-misto',
    category: 'espetinhos',
    name: 'Espeto Misto',
    price: 8,
    image: '/images/esp-misto.webp',
    desc: 'Carne bovina macia e linguiça toscana assadas na brasa com acompanhamentos',
    options: [PONTO_CARNE, ESPETO_EXTRAS],
  },
  {
    id: 'esp-tulipa',
    category: 'espetinhos',
    name: 'Espeto de Tulipa',
    price: 8,
    image: '/images/esp-tulipa.webp',
    desc: 'Meio da asa de frango bem temperado, pele dourada e crocante na brasa',
    options: [ESPETO_EXTRAS],
  },
  {
    id: 'esp-linguica',
    category: 'espetinhos',
    name: 'Espeto de Linguiça',
    price: 8,
    image: '/images/esp-linguica.webp',
    desc: 'Linguiça toscana suculenta assada na brasa com farofa, vinagrete e molho',
    options: [ESPETO_EXTRAS],
  },
  {
    id: 'esp-kafta',
    category: 'espetinhos',
    name: 'Espeto de Kafta',
    price: 8,
    image: '/images/esp-kafta.webp',
    desc: 'Kafta bovina artesanal temperada com ervas frescas e especiarias na brasa',
    options: [PONTO_CARNE, ESPETO_EXTRAS],
  },
  {
    id: 'esp-medalhao',
    category: 'espetinhos',
    name: 'Espeto Medalhão',
    price: 8,
    image: '/images/esp-medalhao.webp',
    desc: 'Medalhões suculentos enrolados em bacon bem dourado e crocante na brasa',
    tag: 'Clássico',
    options: [PONTO_CARNE, ESPETO_EXTRAS],
  },
  {
    id: 'esp-queijo',
    category: 'espetinhos',
    name: 'Espeto de Queijo Coalho',
    price: 8,
    image: '/images/esp-queijo.webp',
    desc: 'Queijo coalho tostado na brasa, casquinha dourada por fora e macio por dentro',
    options: [QUEIJO_OPCOES],
  },
  {
    id: 'esp-pao-alho',
    category: 'espetinhos',
    name: 'Pão de Alho na Brasa',
    price: 8,
    image: '/images/esp-pao-alho.webp',
    desc: 'Pão de alho recheado com pasta cremosa da casa e queijo gratinado na brasa',
    options: [PAO_ALHO_OPCOES],
  },

  // --- JANTINHA ---
  {
    id: 'jantinha-completa',
    category: 'jantinha',
    name: 'Jantinha Completa',
    price: 20,
    image: '/images/jantinha-completa.webp',
    desc: '1 espeto na brasa à sua escolha servido com arroz branco soltinho, farofa temperada e vinagrete fresco',
    tag: 'Melhor custo-benefício',
    options: [JANTINHA_ESPETO, JANTINHA_ADICIONAIS],
  },

  // --- ESPECIAIS DA CASA ---
  {
    id: 'baiao',
    category: 'especiais',
    name: 'Baião de Dois',
    price: 22,
    image: '/images/baiao.webp',
    desc: 'Arroz com feijão-de-corda, queijo coalho dourado, carne-seca, bacon e cheiro-verde',
    tag: 'Favorito da casa',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'costela',
    category: 'especiais',
    name: 'Costela Cozida',
    price: 22,
    image: '/images/costela.webp',
    desc: 'Costela bovina cozida lentamente com mandioca macia, arroz soltinho e feijão carioca',
    tag: 'Muito elogiada',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'dobradinha',
    category: 'especiais',
    name: 'Dobradinha',
    price: 22,
    image: '/images/dobradinha.webp',
    desc: 'Receita tradicional cozida com feijão branco cremoso, calabresa, bacon e salsa',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'feijoada',
    category: 'especiais',
    name: 'Feijoada Completa',
    price: 22,
    image: '/images/feijoada.webp',
    desc: 'Feijão preto encorpado com paio, costelinha e carne-seca, arroz, couve e farofa',
    tag: 'Tradição',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'mocoto',
    category: 'especiais',
    name: 'Mocotó',
    price: 22,
    image: '/images/mocoto.webp',
    desc: 'Caldo de mocotó bem encorpado, quente e rico em tempero caseiro com cheiro-verde',
    options: [PRATO_MODO, PRATO_PREFERENCIAS],
  },
  {
    id: 'rabada',
    category: 'especiais',
    name: 'Rabada',
    price: 22,
    image: '/images/rabada.webp',
    desc: 'Rabada bovina cozida no ponto certo em molho caseiro com agrião fresco, arroz e farofa',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'sarapatel',
    category: 'especiais',
    name: 'Sarapatel',
    price: 22,
    image: '/images/sarapatel.webp',
    desc: 'Prato típico nordestino com tempero marcante da casa, arroz branco e farinha',
    options: [PRATO_MODO, PRATO_PREFERENCIAS],
  },

  // --- ALMOÇO & JANTAR (R$ 22,00) ---
  {
    id: 'churrasco-prato',
    category: 'pratos',
    name: 'Prato de Churrasco',
    price: 22,
    image: '/images/churrasco-prato.webp',
    desc: 'Carnes assadas na brasa e linguiça com arroz soltinho, feijão carioca, farofa e salada',
    options: [PONTO_CARNE, PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'contra-file',
    category: 'pratos',
    name: 'Contra Filé Grelhado',
    price: 22,
    image: '/images/contra-file.webp',
    desc: 'Bife suculento de contra-filé na chapa com arroz branco, feijão, farofa e salada',
    options: [PONTO_CARNE, PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'bife-parmegiana',
    category: 'pratos',
    name: 'Bife à Parmegiana',
    price: 22,
    image: '/images/bife-parmegiana.webp',
    desc: 'Bife bovino empanado com molho de tomate caseiro, muçarela gratinada, arroz e fritas',
    tag: 'Mais pedido',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'bife-milanesa',
    category: 'pratos',
    name: 'Bife à Milanesa',
    price: 22,
    image: '/images/bife-milanesa.webp',
    desc: 'Bife bovino empanado dourado e crocante com arroz, feijão carioca, farofa e salada',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'carne-panela',
    category: 'pratos',
    name: 'Carne de Panela',
    price: 22,
    image: '/images/carne-panela.webp',
    desc: 'Carne bovina cozida macia com batatas e cenouras no molho caseiro, arroz e feijão',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'frango-parmegiana',
    category: 'pratos',
    name: 'Filé de Frango à Parmegiana',
    price: 22,
    image: '/images/frango-parmegiana.webp',
    desc: 'Filé de frango empanado com molho artesanal, queijo gratinado, arroz e fritas',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'frango-milanesa',
    category: 'pratos',
    name: 'Filé de Frango à Milanesa',
    price: 22,
    image: '/images/frango-milanesa.webp',
    desc: 'Filé de frango empanado sequinho e crocante com arroz, feijão carioca e salada',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'file-frango',
    category: 'pratos',
    name: 'Filé de Frango Grelhado',
    price: 22,
    image: '/images/file-frango.webp',
    desc: 'Filé de frango dourado na chapa com ervas, arroz branco, feijão e salada fresca',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'frango-passarinho',
    category: 'pratos',
    name: 'Frango a Passarinho',
    price: 22,
    image: '/images/frango-passarinho.webp',
    desc: 'Pedaços de frango fritos bem dourados com alho e ervas, servidos com arroz e feijão',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'bisteca',
    category: 'pratos',
    name: 'Bisteca Suína',
    price: 22,
    image: '/images/bisteca.webp',
    desc: 'Bisteca suína grelhada acebolada com arroz branco, feijão carioca, farofa e couve',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'calabresa-prato',
    category: 'pratos',
    name: 'Calabresa Acebolada',
    price: 22,
    image: '/images/calabresa-prato.webp',
    desc: 'Calabresa fatiada dourada na chapa com bastante cebola, arroz, feijão e vinagrete',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },
  {
    id: 'omelete',
    category: 'pratos',
    name: 'Omelete Completo',
    price: 22,
    image: '/images/omelete.webp',
    desc: 'Omelete recheado com queijo, presunto, tomate e cheiro-verde, arroz, feijão e salada',
    options: [PRATO_MODO, PRATO_PREFERENCIAS, PRATO_ADICIONAIS],
  },

  // --- BEBIDAS ---
  {
    id: 'heineken',
    category: 'bebidas',
    name: 'Cerveja Heineken',
    price: 14,
    image: '/images/heineken.webp',
    desc: 'Puro malte trincando de gelada para acompanhar seus espetinhos na brasa',
    quickDetail: 'Com copo gelado',
    options: [
      {
        id: 'copo-cerveja',
        label: 'Como deseja servir?',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: [
          { label: 'Com copo gelado', delta: 0 },
          { label: 'Sem copo', delta: 0 },
        ],
      },
    ],
  },
  {
    id: 'refri',
    category: 'bebidas',
    name: 'Refrigerante Lata',
    price: 7,
    image: '/images/refri.webp',
    desc: 'Lata 350 ml bem gelada — Coca-Cola, Zero, Guaraná Antarctica ou Fanta',
    quickDetail: 'Coca-Cola Original · Com copo e gelo',
    options: [
      {
        id: 'sabor-refri',
        label: 'Escolha o sabor',
        hint: 'Obrigatório',
        type: 'single',
        defaults: [0],
        choices: [
          { label: 'Coca-Cola Original', delta: 0 },
          { label: 'Coca-Cola Zero', delta: 0 },
          { label: 'Guaraná Antarctica', delta: 0 },
          { label: 'Fanta Laranja', delta: 0 },
        ],
      },
      {
        id: 'gelo-refri',
        label: 'Copo',
        hint: 'Grátis',
        type: 'single',
        defaults: [0],
        choices: [
          { label: 'Com copo, gelo e limão', delta: 0 },
          { label: 'Somente a lata', delta: 0 },
        ],
      },
    ],
  },
  {
    id: 'suco',
    category: 'bebidas',
    name: 'Suco Natural',
    price: 10,
    image: '/images/suco.webp',
    desc: 'Copo grande preparado na hora, refrescante e bem gelado',
    quickDetail: 'Laranja natural · Adoçado na medida',
    options: [
      {
        id: 'sabor-suco',
        label: 'Escolha a fruta',
        hint: 'Obrigatório',
        type: 'single',
        defaults: [0],
        choices: [
          { label: 'Laranja natural', delta: 0 },
          { label: 'Limão espremido', delta: 0 },
          { label: 'Maracujá', delta: 0 },
          { label: 'Acerola', delta: 0 },
        ],
      },
      {
        id: 'acucar-suco',
        label: 'Preferência',
        hint: 'Grátis',
        type: 'single',
        defaults: [0],
        choices: [
          { label: 'Adoçado na medida', delta: 0 },
          { label: 'Sem açúcar', delta: 0 },
          { label: 'Pouco gelo', delta: 0 },
        ],
      },
    ],
  },
  {
    id: 'agua',
    category: 'bebidas',
    name: 'Água Mineral',
    price: 4,
    image: '/images/agua.webp',
    desc: 'Garrafa 500 ml bem gelada, com ou sem gás',
    quickDetail: 'Sem gás · gelada',
    options: [
      {
        id: 'tipo-agua',
        label: 'Tipo',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: [
          { label: 'Sem gás · gelada', delta: 0 },
          { label: 'Com gás · gelada', delta: 0 },
          { label: 'Sem gás · natural', delta: 0 },
        ],
      },
    ],
  },
]

export function formatBRL(v) {
  return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function isOpenNow() {
  const now = new Date()
  const spHour = Number(
    new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: 'numeric', hour12: false }).format(now),
  )
  return spHour >= BUSINESS.openHour && spHour < BUSINESS.closeHour
}
