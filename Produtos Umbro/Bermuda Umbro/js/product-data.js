
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Shorts de Corrida Umbro",
  sku: "MKG-RUN-001",
  shortDescription: "Tênis de corrida leve com amortecimento responsivo.",
  description: "Short de corrida leve com amortecimento responsivo, ideal para treinos e competições. Disponível em várias cores e tamanhos.",
  price: 49.90,
  originalPrice: 109.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVuG0zPgOcTe_gZrvPv9zoqh-8l7D7yAe5ssXEPZQq3A&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk8KvaN9VIa7jmt6iY0SeaT7OvAIOvA2jVV9wffPA4SQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxczwAFzy4mWNLqpGPdkKHVX7sXIX9dEi0TWKhyDdSSQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpf1kP1a8hDy9SG-3zjVShDWj7iwMdx0HmdH_Pg-JZhw&s=10%22"
    ]},

    { name: "Branco", skuSuffix: "BR", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRruDTr6u0ccXk6e9B9XJ1hl7wJoRAivuJvFWsNOORCw&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRF-QqcM_ux8vqoaYP3VBm_hmrSaqX5xoI_Lo4qCPP5w&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN_nt2uxoMVideXPcMaESACWRr9OUlB632GFQ0cwPcIA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWePEYO5Ad4JR5HEeAI4aH1v_9OETV_pa-ZIFDNS9rtA&s"
    ]},

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://umbro.vtexassets.com/arquivos/ids/534611/66705U_MRY.jpg?v=639288610324500000",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfPtMb3vX7e-5CAk1DNIjjku0wcr5rURJSYNvPjXvqrg&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgkviP8EMMpNqv9wdcwobKUb8ugpMCTHCk079GKL84qA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIs1asb8gioYJLiTiy81qzNVHRWy7h1hGh7sHWPCrBdg&s"
    ]}
  ],

  sizes: ["pp","p", "m", "g", "gg",].map(s => ({ size: s, available: ![41,48].includes(s) })),
  sizeChart: { headers: ["Tamanho BR","Comprimento do corpo (cm)"], rows: [
  ["P", 72, 78],
  ["M", 78, 84],
  ["G", 84, 90],
  ["GG", 90, 96],
  ["XGG", 96, 104]
]},

  specifications: [
    { title: "Material", value: "Poliéster" },
    { title: "Indicação", value: "Corrida" },
    { title: "Tecnologia", value: "Dri-FIT" },
  ],

  
  categories: ["Black Friday","Esportes","Homens","Mulheres","Infantil","Calçados","Roupas","Corrida","Futebol","Basquete","Suplementos","Marcas","Outlet"],
  related: []                          
};
