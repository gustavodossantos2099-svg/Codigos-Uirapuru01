
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Camisa de Compressão Umbro",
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
      "https://imgcentauro-a.akamaihd.net/1024x1024/M11V2302A4.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC1CMabERACNrUTwPDQ4pFd37gHP3yZotIurcK8DgtlQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwVXWVl7zbwcIfCbpvrhWFYw0MbWJz4-rbWfpY7ukBYg&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_JIKy8971SJ6Ql4CHU5-Ngw2oqAHaUlaCArZG0pQM5w&s"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://http2.mlstatic.com/D_NQ_NP_736426-MLB105003383288_012026-O-camisa-vasco-da-gama-termica-2017-compressao--umbro.webp",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKBmtFApVWeAWVm3NvjsO-XQSMkp_1SONsnVXlVE98pQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR56QVlAcCsIper1uP3OHYkD8ExWV7v5LMDUditmFkNcA&s",
      "https://http2.mlstatic.com/D_Q_NP_2X_694941-MLB116362593635_082026-P.webp"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://imgcentauro-a.akamaihd.net/1024x1024/M19H5N83A3.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHxJxVu_mHIpuHt8MnG_ZGG27NtRvCJ4r2YiR0dnxObA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQcu1MIqZw1V093j2SDySjfTbKa_uDOPo0_KmqfNf8Fw&s",
      "https://imgcentauro-a.akamaihd.net/1024x1024/M19H5N83A2.jpg"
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
