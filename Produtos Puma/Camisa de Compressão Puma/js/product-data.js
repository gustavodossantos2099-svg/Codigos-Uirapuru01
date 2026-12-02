
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Camisa de Compressão Puma",
  sku: "MKG-RUN-001",
  shortDescription: "Camisa leve com tecnologia de respirabilidade.",
  description: "Camisa com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 79.90,
  originalPrice: 150.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQICfKIufjZt6Batej867fH0xmN7hFIKPadVJVC4Tr1Xg&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSB3JQyLPb6wboHhp3zNtZl0OZFM4fpxFpoFN2MOu_SA&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST7IcJm6GzF8Na6BaBdl1Vo0T9dgN47OuBGHKb-BnZCw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnsIg2pqBIHJM60FPmDJ84GHkDriysGVY4CfVjRKpShw&s=10%22"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://images.tcdn.com.br/img/img_prod/311840/camiseta_puma_performance_ss_logo_branca_3_20261006113930_f9b7481eed29.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwJOR1S_Z4aXaTK03cNU3r-wIVQ4_gwQ4PApehKKUCVQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtwUf3bYKRQy8pIIIuWfM_HYv8NKpsvogda_-9Dr6cVg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8QeluA03nnaMuHlazkHcTzVoPe_fH-4WfwZrASoF1dg&s=10"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSACJe8_cUASdl8I212_ZaTi605txAWtUPQVZ2QZ3qxoA&s=10",
      "https://static.ativaesportes.com.br/public/ativaesportes/imagens/produtos/camiseta-m-c-m-active-big-logo-40128.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuDzvvqmvbQ9foYXuLpcSd2LrZSWIUDlqR3ptc2YsPGA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-RhJX9YUqCYKF5sgD4gJpCJ-Jhs2roSkR1mYcE5aZmQ&s=10"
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
