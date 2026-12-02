
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Blusa Térmica Nike",
  sku: "MKG-RUN-001",
  shortDescription: "Blusa térmica leve com tecnologia de respirabilidade.",
  description: "Blusa térmica com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 149.90,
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
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/N30719s.jpg?im=Resize,width=750",
      "https://imgcentauro-a.akamaihd.net/1024x1024/9976ZT31A5.jpg",
      "https://images.tcdn.com.br/img/img_prod/1303097/camiseta_termica_nike_pro_drifit_tight_top_ls_manga_longa_91233_1_e669292bda9f0b3d607d2b40e14cf57e.jpg"] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://imgnike-a.akamaihd.net/1300x1300/00012951A2.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTsePzx7YjxgKDJZ8MUyioPVD0Qp2aAJeQTvMCTEwydrp_I8cANZznRrI&s=10",
      "https://http2.mlstatic.com/D_NQ_NP_850079-MLB109089710764_042026-F.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-WaIayloEDN811_fe31SP7Pn2MhsY1KkwS9SGQN4ZK1dOPAa63AIK1Mb-&s=10"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNLJBERJDkEfk9Mk7zrTvJxjV0WIqq9dkEhFCwQQtOg6Cw4JwVTsZELUA&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzkK3LRp6xJa9F_jBdkU8BiRkX_0Up_fSQZoFYSSpUJw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9ApUAyfhyAQgalq7S_hLt5rYxoWF1JoMwwJndLn8Ygw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXmDd_trRL3lDVhikOUMVwvTcUhi3U0JanDmBT0NDwUQ&s"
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
