
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Blusa de Térmica Umbro",
  sku: "MKG-RUN-001",
  shortDescription: "Blusa leve com tecnologia de respirabilidade.",
  description: "Blusa com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 100.90,
  originalPrice: 199.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://cdn.dooca.store/852/products/elite_640x640+fill_ffffff.png?v=1694639344&webp=0",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWo0RIYvq7diEAdzW2kSBx1H2cL76rKx5S5HE-1Gdojg&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUICddiWwofdRhPv8yvoTH72Z_Vv7MytHUuAUOeyt-Mw&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHa7ulKvF3fVSesDgGhHsSgTPuWeD5LQCpp4HRrRtQqPP7br2YwA7LJrxR&s=10%22"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://static.santosstore.com.br/produtos/camisa-termica-umbro-diamond-touch-manga-longa-masculina/14/2IA-6930-014/2IA-6930-014_zoom1.jpg?ts=1781240476&ims=326x",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoqzLP0ZuoPP2eZE1p2gsw-oFlkj8H75AUWdxF8e93rQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWPsWuC1ABCuiiGsi2ZrP3CgGvt2IyQCa0E-UuCyTwhQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHyThNYRkmo-SfwzwnTfuAowksL8EXaYYGvBAxAVYpQQ&s"
    ], },

    { name: "Azul",   skuSuffix: "RX", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbI-GPamL0KSySD81pVfqq9qYBU3QQZ6AF8ufjpsChAw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLW1ygkMCcv8JqdvQ5e5uxUmMKONqxpBiBzjf4Krt9Kg&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMjiNjGQIkWATK_-Gir5QogDAH_69jTZpLAW9f-5NDEA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDsQnxK_5WfIpjUcW3HwAKceYDWIXhH_nTKEUcbQ7Kuw&s"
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
