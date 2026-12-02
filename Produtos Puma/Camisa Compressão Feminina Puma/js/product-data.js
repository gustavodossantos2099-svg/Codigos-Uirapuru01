
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Camisa de Compressão Puma Feminina",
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
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxA_pEyCFgm0TuOLgfxf_Mp6pdfCcrGAuEwReL5L-ufg&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsQ0ZPm3NlkJ4od1K1ivdjtRdE7cFVoOBIlKqeb-0-XA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWVHCVFIeEAFBEovjGEYt3iGQasH22rWesxQUmUk-w2Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3v_VAG0FhtJHoTaTwIAKR_aE3jJoNkWUXmJPXE49i5w&s"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU00828J0O5rqA7c6YH1Bc4bXzFjZswTHUkK_zj-00sg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrNKQ_9CMyK7Q-ZVbiYf9Coqc5S9yPncn16DCpSrfMdA&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuxwx3_QpyEEljfhRmrfBrVhZBYkWRFAqYdv3RKqGhCA&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrkXrPcGlkPhBSwtQqQYk8LTScPTevt6c01TmmkjVlyKGRz49WP_wfnAg&s=10"
    ], },

    { name: "Azul",   skuSuffix: "RX", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2kPR2Nyp6b0ai3VDw0sN4lAAf4FYqcXBprZE-nQFArA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_hKS5BAryaOaBLc0EqGUjnzCr_TLfYzhVV6ZTou_Znw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHKHnkrZ2YqUEqj6IL1eqzsu17C3DFWbb4TaADcniL-g&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJtu-5bnvXczYgXf3BzIBCuUUz04Mc_6vdg1d3s1ICrA&s%22"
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
