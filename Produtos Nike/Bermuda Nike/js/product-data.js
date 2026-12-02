
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Shorts de Corrida Nike",
  sku: "MKG-RUN-001",
  shortDescription: "Tênis de corrida leve com amortecimento responsivo.",
  description: "Short de corrida leve com amortecimento responsivo, ideal para treinos e competições. Disponível em várias cores e tamanhos.",
  price: 69.90,
  originalPrice: 129.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://imgnike-a.akamaihd.net/768x768/024847IDA2.jpg",
      "https://imgnike-a.akamaihd.net/1920x1920/024961ID.jpg",
      "https://imgnike-a.akamaihd.net/1300x1300/028171IDA2.jpg",
      "https://http2.mlstatic.com/D_NQ_NP_614404-MLB28632633459_112018-O-shorts-nike-masculino-drifit-corrida-preto-standard-original.webp"
    ]},

    { name: "Branco", skuSuffix: "BR", images: [
      "https://static.prospin.com.br/media/catalog/product/cache/93a5fba9ddc4dcf196f13306478d29a3/f/d/fd5380-100-shorts-nike-court-dri-fit-victory-7in-masc-branco-d4.jpg",
      "https://tennisway.com.br/image/cache/catalog/Vestu%C3%A1rio/MASCULINO/M%20NIKE/SHORTS%20NIKE%20COURT%20DRIFIT%20VICTORY%207IN%20BRANCO-650x650.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsXjWtFSbilWhvJCHVHkaMbi9IPnXygi6OALx51CrqxDFpPTMO9_R2eFz0&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_I4cS6nUK96niNolOtAHsEVkZSSfTFIO1joRQt5e9xZSfB55cgwXDBd4&s=10"
    ]},

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://surfalive.fbitsstatic.net/img/p/bermuda-nike-dri-fit-woven-cinza-98820/274090-1.jpg?w=1000&h=1000&v=no-value",
      "https://grupooscar.vtexassets.com/arquivos/ids/10815835/Nike-Bermuda-IF2177-084-M-DF-TOTALITY-7IN-CinzaPreto-Poliester-999999992715970--1-.webp?v=639081702462170000",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgxEEjJo3_LhHvFSc5yxeQj4kzwtsAZwsJg0oOdy4Rkg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6z03buBC0SKOiCAotL-sC71DXu7RZeF4zijdyH3ZrgQ&s"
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
