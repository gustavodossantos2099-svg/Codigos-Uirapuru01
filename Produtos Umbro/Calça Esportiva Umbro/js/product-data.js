
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Calça Esportiva Umbro",
  sku: "MKG-RUN-001",
  shortDescription: "Calça leve com tecnologia de respirabilidade.",
  description: "Calça com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 99.90,
  originalPrice: 129.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://umbro.vtexassets.com/arquivos/ids/461325/2T08001_121.jpg?v=638295659079370000%22",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQONS2uuWw6sIGyMsc4_Sar46Rmc1WVDlbb8q4vmAhybg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDBDz6oLiMRfU-Il3Nxv2snD2RJWGzSuyLjMG426uhmg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVreOmjv1sDlJcNL9ioXqTZa9QZdSeYXdHHoAguYMlIA&s"
    ] },

    { name: "azul", skuSuffix: "BR", images: [
      "https://umbro.vtexassets.com/arquivos/ids/534092-3840-auto/U11L00601_333.webp?v=639288553196430000&quality=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9QrwqnEXv1bOidaBt1_nOlmbJs2Dv9bWWEYrcYvHmSw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9C-aZtf-l03A6JsrnKQcZBzK2ephoIUfIIZNd6ZYIMA&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHrssu5xCaCLek6tqu8D5yu0HWky6Csjit9_LNvjtP1A&s"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://http2.mlstatic.com/D_NQ_NP_925862-MLB103542296701_012026-O-calca-umbro-tape-legacy-esportiva-cinza-masculina-original.webp",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRARR_DhWp6sHT7ol4PQguYeEBwmJTiaVKOM47y99B4A&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYlo5boOvzVctkQdlQeh55KHTwDC81ZUSBawucJRm6RA&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXFPYWscll5x6E3VTi3k2-3ifUREH8fDmOcKcnNF4NTw&s"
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
