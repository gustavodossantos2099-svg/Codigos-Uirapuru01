
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Calça Nike",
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
      "https://images.tcdn.com.br/img/img_prod/1111144/arrumar_calca_nike_dri_fit_academy_preta_branca_masculina_1825_1_b2ae8d55810d74be3e3faef06b51e428.jpg",
      "https://esportelegal.fbitsstatic.net/img/p/calca-nike-dri-fit-park-masculina-137330/505448-1.jpg?w=1000&h=1000&v=202608210934",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjsl0B-sF35dIirmacAqy0V1-6AzOviA4thcIOHYXQtm9R2k7QmKETVkw&s=10%22",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_4wZYcK2gaJPTw-_ahxAJ0YgZH9gi8_2owmLmdfEtZZ6_KOw27r71sGw&s=10"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcjGar0k94PmAT4awusU-VmKlyg3S9_BvOQ9CGJhrVyw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi-XWkm3UdaNNcWoBLQjqR8VFn58ZCl5z-wHdQ6grqI62I3MA5ci3q5rlW&s=10",
      "https://imgnike-a.akamaihd.net/1300x1300/02957951A1.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk8x3wnuccZkc21-8bOQ-Hb9Sl9GLBCNkknMAkF6mIn6OJwTLenrxYVqA&s=10"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://imgcentauro-a.akamaihd.net/1024x1024/99546003A7.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_GJ9zEx-KvSfkJ5QKmfuZKM22_vmw7oDNj5bmEYK6zg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsPXl3HILjPgsM1KIC9zROPky75QRIzRO2ecAV293YIM6MgY_-EO-z-7k&s=10",
      "https://shop2gether.fbitsstatic.net/img/p/calca-masculina-futura-jogger-cinza-274663/822052.jpg?w=1225&h=1633&v=202603061858"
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
