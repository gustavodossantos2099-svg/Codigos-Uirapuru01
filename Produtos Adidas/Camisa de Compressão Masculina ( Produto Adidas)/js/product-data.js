
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Camisa de Compressão Adidas ",
  sku: "MKG-RUN-001",
  shortDescription: "Camisa leve com tecnologia de respirabilidade.",
  description: "Camisa com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 89.90,
  originalPrice: 150.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://cdn.mundodocombate.com.br/catalog/product/cache/d3d7c9b1bf557c2d54e22325ef75579f/a/d/adicsr01_p_b.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHA5FIhgUCijit_PSy-Vauk5cEY7OGUFaZpniHA_b5ZA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL1i1HTaWdPvsmba84DCuDNOCu44rgYVYO1Bhqv7nZUl9v2zlZ4k84iYlC&s=10",
      "https://assets.adidas.com/images/w_500,f_auto,q_auto/f616fc575635410189d47abf5bf3974a_9366/Camiseta_Treino_Manga_Longa_TECHFIT_Compression_Preto_JE6702.jpg"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://m.media-amazon.com/images/I/519JUqzAU-L._AC_SL1500_.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl9OF3CQVlChFKGJkUG-GV_ygBXCyOyQpTbO_o3XtRSQ&s",
      "https://imgcentauro-a.akamaihd.net/1024x1024/98660401A7.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLrCaL_mEO4u7YVJXAspmdG4AI6irmojOv0kLOG9w5Xw&s=10"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://assets.adidas.com/images/w_500,f_auto,q_auto/384077f3656d49b39f024265c8544eef_faec/Camiseta_Treino_Manga_Longa_TECHFIT_Compression_Cinza_KR2421_db21_mdl.jpg",
      "https://assets.adidas.com/images/w_500,f_auto,q_auto/ce6b848342a442009da38ff608cb88de_9366/Camiseta_Treino_Manga_Longa_TECHFIT_Compression_Cinza_KR2421_42_detail.jpg",
      "https://assets.adidas.com/videos/w_500,f_auto,q_auto/7a385ef0fe764efcb4e0fd71c95ef6ae_d98c/Camiseta_Treino_Manga_Longa_TECHFIT_Compression_Cinza_KR2421_video.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnIoQVbCS0C4oYAsnM27IkZJyfwPCNe2OfK4BWIpN1xg&s"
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
