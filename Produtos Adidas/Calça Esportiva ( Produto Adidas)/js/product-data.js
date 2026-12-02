
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Calça Esportiva Adidas",
  sku: "MKG-RUN-001",
  shortDescription: "Calça leve com tecnologia de respirabilidade.",
  description: "Calça com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 89.90,
  originalPrice: 129.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5DvJs80zzOUSn-A6VjsPDEnTp526zk5dl790c3aQsOw&s=10%22",
      "https://assets.adidas.com/images/w_500,f_auto,q_auto/f623f1ee01e64b1c98d7f552a75e875f_9366/CALCA_DE_TREINO_TIRO_26_ESSENTIALS_Preto_KG0809_21_model.jpg",
      "https://grupooscar.vtexassets.com/arquivos/ids/11140883-154-auto/999999992751933-Image-2.webp?v=639174069804670000&quality=8",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbkHZRDu6pUgU8ZiHhAVWotkf-50sFIznsJAefJlml4A&s"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://assets.adidas.com/images/w_500,f_auto,q_auto/bc95c3535f624e5a81f8ebc000b92275_faec/CALCA_ADIDAS_Z.N.E._Branco_KF3817_db21_mdl.jpg",
      "https://assets.adidas.com/images/w_500,f_auto,q_auto/0c200c08d7464639beac1890e6cb43c7_9366/CALCA_ADIDAS_Z.N.E._Branco_KF6337_21_model.jpg",
      "https://assets.adidas.com/images/c_fill,g_auto,w_1200,h_630,f_auto,q_auto/w_500,f_auto,q_auto/46d6ca620f0a462288d3c8e1cb7fd627_9366/Calca_adidas_Z.N.E._Branco_JE7843_21_model.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxWzIT3DgjHgx0kqxuOtRvW_Q9mgGrWzshiqKNmN8AcUL8uFZiiTnosY8&s=10"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqwucCJndM1rgNVc1Twt5bDaeKxrvS9gM18VVbHhYFWVetC-9tLQL0QRs&s=10",
      "https://images.tcdn.com.br/img/img_prod/311840/calca_adidas_single_3_listras_cinza_153944_2_cc4175d4facd76dda1fcf123f7382bcb.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxSMpePAPYmnoUytgIxfO8Q_bAkgop6H9EObNXu95ZYA&s=10",
      "https://images.tcdn.com.br/img/img_prod/311840/calca_adidas_single_3_listras_cinza_153944_6_f664629a2f0cc3182684f256641786c9.jpg"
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
