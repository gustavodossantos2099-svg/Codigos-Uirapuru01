
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Faixa de Cabeça Nike ",
  sku: "MKG-RUN-001",
  shortDescription: "Faixa de cabeça para prática de esportes, com material respirável e tecnologia de amortecimento.",
  description: "Faixa de cabeça para prática de esportes, com material respirável e tecnologia de amortecimento. Ideal para proteção e conforto durante o exercício.",
  price: 59.90,
  originalPrice: 79.99,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Faixa",  skuSuffix: "PT", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsPTUDcjMDZ6MzoVp9jRKQAb0Hv9Aplgnb6-Mr79umSQ&s",
      "https://m.media-amazon.com/images/I/61co2+SZpsL._AC_UF1000,1000_QL80_.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlZQeUBbwARuSdfitj-RzR1DkGt7fLNW2AEex7t95hOQ&s=10%22",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2OhNjEfAQgSlgK6FEx9AAhcKPVE9rr2GkJUttH1rdziFkfeQ6pA2tsBgM&s=10"
    ]},


  ],

  sizes: ["pp","p","m","g","gg"].map(s => ({ size: s, available: ![41,48].includes(s) })),
  sizeChart: { headers: ["Tamanho BR","Comprimento do corpo (cm)"], 
 rows: [
  ["Infantil", "48–52 cm"],
  ["PP", "52–54 cm"],
  ["P", "54–56 cm"],
  ["M", "56–58 cm"],
  ["G", "58–60 cm"],
  ["GG", "60–62 cm"]
]},

  specifications: [
    { title: "Material", value: "Malha respirável e sintético" },
    { title: "Indicação", value: "Corrida e treinos" },
    { title: "Tecnologia", value: "Costura à máquina" },
  ],

  
  categories: ["Black Friday","Esportes","Homens","Mulheres","Infantil","Calçados","Roupas","Corrida","Futebol","Basquete","Suplementos","Marcas","Outlet"],
  related: []                          
};
