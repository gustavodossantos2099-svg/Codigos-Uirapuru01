
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Corta Vento NY",
  sku: "MKG-RUN-001",
  shortDescription: "Corta vento leve com tecnologia de respirabilidade.",
  description: "Corta vento com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 289.90,
  originalPrice: 369.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRklXIcfFNH97DFVi3pH9dbS47RRwRFbs6mpn14o-x664N8Pzv8V-3cz-8h&s=10%22",
      "https://images.tcdn.com.br/img/img_prod/1373958/jaqueta_corta_vento_new_era_sazonal_quad_ny_yankees_preto_4017_1_778052b3842d6089347a817013a1ef46.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5UZTUtQSRWKIxptifYLJxp1E2oBgcyVOBXd2ucq3N_f4lA-yf-YPgN6k&s=10",
      "https://http2.mlstatic.com/D_NQ_NP_933025-MLB97807678552_112025-O-jaqueta-corta-vento-new-era-new-york-yankees-core-street.webp"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://static.sessionstore.com.br/public/session/imagens/produtos/jaqueta-corta-vento-masculina-new-era-neyyan-branco-649f41eb28599.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsrHZlRYhV9I6dv71L8QUlWzfvyKvVlrKGL_WMFQiGMVgmnmjVpGvxTPOh&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu6QITs6l8u4qkOn-SV8ioGOI6cRAkPge7T_6r45lWiEI0Izy-Bq52wCE&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtSTh5MREpd7_TKRhfa6dZhcyhwgKNRTDyrkrvN984TQ&s=10"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://www.m10.com.br/wp-content/uploads/2023/02/11500324.C1.4-0.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ42fk7Ur_8DZICT2gMkp19ik47qWzHznnDLjh2cqJRouqvaYiEo2k2yOA&s=10",
      "https://images.tcdn.com.br/img/img_prod/1373958/jaqueta_corta_vento_new_era_sazonal_quad_ny_yankees_preto_4017_1_778052b3842d6089347a817013a1ef46.jpg",
      "https://monteleste.cdn.magazord.com.br/img/2024/04/produto/2297/monte-leste0861.jpg?ims=900x1200"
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
    { title: "Material", value: "tecido sintético leve de trama fechada" },
    { title: "Indicação", value: "Corrida" }
  ],
  
  categories: ["Black Friday","Esportes","Homens","Mulheres","Infantil","Calçados","Roupas","Corrida","Futebol","Basquete","Suplementos","Marcas","Outlet"],
  related: []                          
};
