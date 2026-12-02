
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Bola de Futebol Official ",
  sku: "MKG-RUN-001",
  shortDescription: "Bola de futebol oficial com alta qualidade e durabilidade.",
  description: "Bola de futebol oficial com alta qualidade e durabilidade, ideal para treinos e competições. Disponível em várias cores e tamanhos.",
  price: 59.99,
  originalPrice: 79.99,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Bola de Campo",  skuSuffix: "PT", images: [
      "https://images.tcdn.com.br/img/img_prod/1376235/bola_futebol_de_campo_nike_cbf_academy_su23_2049_2_02f38b79e4b77fc181bc34aaeffd9114.jpg",
      "https://m.media-amazon.com/images/I/61YqAjH2fBL.jpg",
      "https://m.media-amazon.com/images/I/61ku1xMfeWL._AC_UF1000,1000_QL80_.jpg",
      "https://m.media-amazon.com/images/I/61ACX1EoqBL.jpg"
    ]},

    { name: "Bola de Futsal", skuSuffix: "BR", images: [
      "https://upsports.vtexassets.com/arquivos/ids/375001/BOLA-NK-FUTSAL-PRO-TEAM-FA25-HV6327-100-100-WHT-BRIGHT-CRIMS--BLK--UNICO.jpg?v=638956486044930000",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSuMwvmYDFadIb5g4bUAu5ChCHlqlqpyMS7iJWh4aYC5LMUunEMEMLqP8I&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf0W9V97J7FhQwsq_RoqRc3Rqwwo2vP3sDU1JYS5FDd7BASp5lF-or_5Y&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9Ucbn_zDzNXGAutLtrNXE8--NQIjmIesNA5q4rUITLxXY1grcoQoQl9k&s=10"
    ]},

    { name: "Bola de Society",   skuSuffix: "RX", images: [
      "https://imgnike-a.akamaihd.net/1300x1300/09475151A2.jpg",
      "https://images.tcdn.com.br/img/img_prod/1376235/bola_futebol_de_campo_nike_cbf_academy_sp26_3753_1_257deb4f53df3ad2db1215cb3a53b71b.jpg",
      "https://images.tcdn.com.br/img/img_prod/1376235/bola_futebol_society_nike_cbf_sp26_3731_1_698a3ad125116a93fd69b050e51963f3.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGReV7unkD_fOpQlkEwTiQ0CIrSH-3QsFwZD8TR8LiF_DwOqr8L8jfR5nQ&s=10"
    ]}
  ],

  sizes: ["Campo","Futsal","Society"].map(s => ({ size: s, available: ![41,48].includes(s) })),
  sizeChart: { headers: ["Tamanho BR","Comprimento do corpo (cm)"], 
 rows: [
  ["Campo", "Tamanho 5", "68–70 cm"],
  ["Society", "Tamanho 5", "66–69 cm"],
  ["Futsal", "Tamanho 4", "62–64 cm"]
]},

  specifications: [
    { title: "Material", value: "borracha, poliuretano (PU), poliéster e etileno vinil acetato (EVA)" },
    { title: "Indicação", value: "Futebol" },
    { title: "Tecnologia", value: "Costura à máquina" },
  ],

  
  categories: ["Black Friday","Esportes","Homens","Mulheres","Infantil","Calçados","Roupas","Corrida","Futebol","Basquete","Suplementos","Marcas","Outlet"],
  related: []                          
};
