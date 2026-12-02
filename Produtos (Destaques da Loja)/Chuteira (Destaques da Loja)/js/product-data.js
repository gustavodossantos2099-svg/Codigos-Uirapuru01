
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Chuteira Nike",
  sku: "MKG-RUN-001",
  shortDescription: "Chuteira de futebol com design moderno e tecnologia de amortecimento para proteção e conforto durante o jogo.",
  description: "Chuteira de futebol com design moderno e tecnologia de amortecimento para proteção e conforto durante o jogo. O material respirável garante ventilação durante o uso intensivo. Ideal para jogadores que buscam desempenho e estilo no campo.",
  price: 179.90,
  originalPrice: 399.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://imgnike-a.akamaihd.net/1920x1920/0114307T.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCkX426ENoRlcYKEyMpswgXY-2q5J8M8uNj9LUfehccw&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaZGtE6-1-g42tVCvG2mrP2eZSYpzBjz6tRWyxFhdn6w&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNpILC6funY_ZbaimbpAuhO8Vgk2eveGSigvMEQn_JDw&s"] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://imgnike-a.akamaihd.net/360x360/00028752.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5flgG3LdoEAV-J608gvYsxC-ch0uIYpVTOtMQ66CcAA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzxNB-on__NpzHK1Z-2aV-GsEKlQqPXfwrM9Ybgu5kXw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLBOpi7oIsF2soxweWFliwQuUicqTDaHIHv1bhNRb_3g&s=10"
    ],
  },

    { name: "Roxo",   skuSuffix: "RX", images: [
      "https://shoxstore.com.br/wp-content/uploads/2025/04/baf1ef94resultado-600x600.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5oC9HIVdwfMNHO1aXBdo9MJwuVCjqUSW068q2RdCRAA&s=10",
      "https://acdn-us.mitiendanube.com/stores/001/653/854/products/35c92986-37cb18c4fde010faa017468095706858-1024-1024.webp",
      "https://acdn-us.mitiendanube.com/stores/001/653/854/products/46328553-e30d7c9617048633af17468095679413-1024-1024.webp"
    ] }
  ],

  sizes: [37,38,39,40,41,42,43,44,45,46,47,48].map(s => ({ size: s, available: ![41,48].includes(s) })),
  sizeChart: { headers: ["Tamanho BR","Comprimento do pé (cm)"], rows: [[37,24.0],[38,24.5],[39,25.5],[40,26.0],[41,26.5],[42,27.5],[43,28.0],[44,28.5],[45,29.5],[46,30.0],[47,30.5],[48,31.0]] },
  specifications: [
    { title: "Material", value: "Malha respirável e sintético" },
    { title: "Indicação", value: "Corrida e treinos" },
    { title: "Solado", value: "Borracha de alta aderência" },
  ],
  
  categories: ["Black Friday","Esportes","Homens","Mulheres","Infantil","Calçados","Roupas","Corrida","Futebol","Basquete","Suplementos","Marcas","Outlet"],
  related: []                          
};
