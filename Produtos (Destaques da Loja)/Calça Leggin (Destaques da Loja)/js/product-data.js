
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Calça Legging Nike",
  sku: "MKG-RUN-001",
  shortDescription: "Calça leve com tecnologia de respirabilidade.",
  description: "Calça com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 179.90,
  originalPrice: 199.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx2TlK2qErEoXDjD6SVEMlXqwW7Vuwu6tToHDjn6qecA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeKnDGHvbWd2ZlleF37Cefm_Vnjt3SBrUnUfbJiwt7N2IiU4D2_1WJp08&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyRoLbdQ8XUYcJEtrecsfFQYUVvCFYamrUWiUZqkbeVw&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH-ctZRtnSJDI-7DePmWAtaLIrrWt2QFJ7lDikkE9k2Q&s=10"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqpdN0TZ3dQ1qtDuNR9pFIE-BDgAZq4s1YBQi8dDIPERIMnPIit5Zkp2g&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRyTQpqQmHt3smSTcj_T5PmafPutf9rnKuQuOSVlen7g&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVPvQlKkZXBR7m-QCxUQLuWSz_CxuxlcKqAaDS9gZFF0IzdTR9g-DQYdrn&s=10",
      "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,c_scale,w_300,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/dd46b312-433f-4381-9180-c8c9be9b97aa/M+NP+DF+3QT+TIGHT.png"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://static.dafiti.com.br/p/nike-legging-nike-pro-cool-cinza-5037-3342582-5-product.jpg?ims=fit-in/325x471",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHXLJ7rJV_03LRAIsXmsCBG6B63qNSOBuhO7v8JL8zLoj-5yj5fmJP2Qg&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxotA8ARgp8rpiyuFFUJ0Thma2JfvIngjGuc0oZTJmKg&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsv0XG-7evdpzVhwVxLa-IJkpMiuHvju6zfV64OVNt_xgf-oUaXIZixio5&s=10"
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
