
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Blusa de Térmica Nike",
  sku: "MKG-RUN-001",
  shortDescription: "Blusa leve com tecnologia de respirabilidade.",
  description: "Blusa com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 129.90,
  originalPrice: 199.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkdcJkkoCrKlvHLJXERvgtb0oabjNJAm7wCZ6SxGqH3knBHna7iUBxqJxZ&s=10%22",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY7EPxbzEuqRLpFMu47N_aD5YR-LHh9x_7oreGgNEW3g&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP5Vwo5wrP2yfcZPcWaI8ZE5dvGvBaXL1x2iS41ySGkA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNfOkPUn1Gd8wJhx-zRs-3HEfbgaM__YpV-1Q1Hk-6eIPCReXmMbYPEqVv&s=10"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://imgnike-a.akamaihd.net/1300x1300/00012951A2.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-qs_AJp2mDG_UM4m3aBVvFolNrZeY8z3AmS4SItgj6NFEbokm_M_7IXA&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM3YXHHot99ghHni0vfQWgQkosXoXdFEL58QooM8THOla9jPw_2xhoYg4&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTsePzx7YjxgKDJZ8MUyioPVD0Qp2aAJeQTvMCTEwydrp_I8cANZznRrI&s=10"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://imgnike-a.akamaihd.net/1300x1300/0012007TA6.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwDAptBnO1OJ1PG0r_dZ5uoJpQdGfOJj-QzeGbBXqlIA&s",
      "https://www.shopmasp.com.br/image/cache/data/Produtos/CA/CAMISETA-NIKE-PRO-COMBAT-COOL-COMPRESSION-MANGA-LONGA-MASCULINA-CINZA-6A0EDF0C-1-1200x1200.jpg.webp",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRGZAl_Tyhl_1N7W6jT7NzRPX5rv3C3dtJsSQ_984v3g&s=10"
    ] }
],

  sizes: ["pp","p", "m", "g", "gg"].map(s => ({ size: s, available: ![41,48].includes(s) })),

  sizeChart: { headers: ["Tamanho BR","Comprimento do corpo (cm)","Largura do corpo (cm)"], rows: [
    ["PP", 84, 65],
    ["P", 92, 68],
    ["M", 100, 71],
    ["G", 108, 74],
    ["GG", 116, 77]
  ] },

  specifications: [
    { title: "Material", value: "Poliéster" },
    { title: "Indicação", value: "Corrida" },
    { title: "Tecnologia", value: "Dri-FIT" }
  ],
  
  categories: ["Black Friday","Esportes","Homens","Mulheres","Infantil","Calçados","Roupas","Corrida","Futebol","Basquete","Suplementos","Marcas","Outlet"],
  related: []                          
};
