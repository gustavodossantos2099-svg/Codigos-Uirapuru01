
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Camisa de Compressão Nike Feminina",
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
      "https://images.tcdn.com.br/img/img_prod/810793/camiseta_nike_feminina_dry_leg_tee_preto_7895_1_483637a141947edd0df701366c5251e8_20260811171606.jpg",
      "https://images.tcdn.com.br/img/img_prod/810793/camiseta_nike_feminina_dry_leg_tee_preto_7895_1_483637a141947edd0df701366c5251e8_20260811171606.jpg",
      "https://images.tcdn.com.br/img/img_prod/868773/camiseta_nike_dri_fit_run_division_preta_feminina_5023_1_8e9786f69a4b856eac95a97f30fa254a.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIyBZ2cov7WZhaQwzZv3ATj-JPEA0MiXOaD0UQlRswmc7V8nPHg5qS28rV&s=10%22"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://imgcentauro-a.akamaihd.net/230x230/97737351A7.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCssQwJOOhN3Qrr9PWZbyDOy_1CLyrmYsz1ThPjpR7-knC63gp-whNGIk&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnTIcHGbUUfn69AYuXj2jLMnkGETnx9-ndY7pGQBj8p3LRGZkfEYztL_k&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQacYeXaFScxN5ztIfQec0sJLEGi2FoiS0JNvozMCqhSg&s"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://imgcentauro-a.akamaihd.net/1024x1024/M0VZ2I03A5.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRseUVLiisAR3e4WIKAW3i9HhAnLkULTH0FqntegoBjeA&s=10",
      "https://images.tcdn.com.br/img/img_prod/817109/camiseta_nike_sportswear_club_essentials_feminina_26625_6_5058bd6345eb3eb5331d0be055b879bc.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBPTZ49MitUcsQ3uN1tkSIKQUMp8vMy7-JY1KyQAK-ZQ&s"
    ] }
],

  sizes: ["pp","p", "m", "g", "gg"].map(s => ({ size: s, available: ![41,48].includes(s) })),

  sizeChart: { headers: ["Tamanho BR","Comprimento do corpo (cm)","Largura do corpo (cm)"], rows: [
  ["PP", 80, 60],
  ["P",  86, 62],
  ["M",  92, 64],
  ["G",  98, 66],
  ["GG", 104, 68]
]},

  specifications: [
    { title: "Material", value: "Poliéster" },
    { title: "Indicação", value: "Corrida" },
    { title: "Tecnologia", value: "Dri-FIT" }
  ],
  
  categories: ["Black Friday","Esportes","Homens","Mulheres","Infantil","Calçados","Roupas","Corrida","Futebol","Basquete","Suplementos","Marcas","Outlet"],
  related: []                          
};
