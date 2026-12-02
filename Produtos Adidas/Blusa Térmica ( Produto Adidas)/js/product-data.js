
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Blusa de Térmica Adidas",
  sku: "MKG-RUN-001",
  shortDescription: "Blusa leve com tecnologia de respirabilidade.",
  description: "Blusa com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 119.90,
  originalPrice: 199.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsosUyi0Eeq_HwpCNspefrXO08jhR09z_OE4fG2l5Dww&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0kiCSLeWw0gs9r3w8yKCYLPtVJh0JMLwUqTTkJG7JmpWafJLKNbtAqV8&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuy_6XNPLCUI1m2pdbrfVaoJsKskWkAhlYIFwB_B5ZxvXjVl9-jcSBPd8&s=10%22",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoU5Nejz_H1IwgrnjjQHaHk5aZVNmuBN3TcjSHMg7V3HMgAKhmsylmx3g&s=10"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW_1a60YvzQBpZv87nsyQ1aZkZ96dmf-DATWhAN_taKQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiUZoqS7HJGab7wf6wGB6ZXQ2qQTq7Rpf27TKaRiKK3g&s",
      "https://static.netshoes.com.br/produtos/camiseta-adidas-essentials-performance-3-listras-manga-longa-masculina/14/NQQ-7024-014/NQQ-7024-014_zoom1.jpg?ts=1785572100",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ78FXdZynkWi-q1FCoMTNMd9-vT5rcqU1LNmfJ_n9gBQ&s"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqnLDv1zi86rDd5PyL5z_Gpd6zf7UaCo-ZMq9VICHQ8WrveruCygzy3tGN&s=10",
      "https://assets.adidas.com/videos/w_500,f_auto,q_auto/7a385ef0fe764efcb4e0fd71c95ef6ae_d98c/Camiseta_Treino_Manga_Longa_TECHFIT_Compression_Cinza_KR2421_video.jpg",
      "https://assets.adidas.com/images/w_500,f_auto,q_auto/ce6b848342a442009da38ff608cb88de_9366/Camiseta_Treino_Manga_Longa_TECHFIT_Compression_Cinza_KR2421_42_detail.jpg",
      "https://assets.adidas.com/images/w_500,f_auto,q_auto/384077f3656d49b39f024265c8544eef_9366/Camiseta_Treino_Manga_Longa_TECHFIT_Compression_Cinza_KR2421_21_model.jpg"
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
