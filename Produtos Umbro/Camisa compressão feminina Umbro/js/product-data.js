
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Camisa de Compressão Umbro Feminina",
  sku: "MKG-RUN-001",
  shortDescription: "Camisa leve com tecnologia de respirabilidade.",
  description: "Camisa com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 100.90,
  originalPrice: 150.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpx1KdjPw0S6NtvjG6lf3ifk1be0IKRnwBSetZY3-xsQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc6tyH93CaRuSQFdjXc04qi0o0e9hzBJ33wcPIIh6VPA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_x-pgFz-7zj8FKvaNFRzLIsKJjwyTgHmbIfz1DVQeFA&s",
      "https://umbro.vtexassets.com/arquivos/ids/508744-3840-auto/U12TW00090_111.webp?v=639141966168800000&quality=10%22"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://imgcentauro-a.akamaihd.net/1024x1024/M1970H01A2.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1eva0h9pvpNWFR3JC2Kxb6_lK8nOqd76cZKHAR1xgTQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnR8dHW92U9RD-_rEZQ6sO0rGH2visudxd1W55hshBkA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLLXa5QwOkwNAgOKCwqaF1p2rNCbV04RwAcglk970obw&s"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://imgcentauro-a.akamaihd.net/1024x1024/M18S3303A1.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwPPE-_GD2z5Aew_NBqNRFCQ3LVo77Ui1uVmhiFWBSKw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQu6HKcg9Zr8xYP1dA7_HWHXiwLxrmlxgg1GEoe8xINA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIN7_MaocnLIhN095N5CkCPkmwMfyqG9WN7Wa3ns1m0g&s"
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
