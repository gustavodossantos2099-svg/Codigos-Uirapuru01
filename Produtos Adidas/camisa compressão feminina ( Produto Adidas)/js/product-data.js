
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Camisa de Compressão Adidas Feminina",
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
      "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSYE1QVI6SCKCI0hroekVwIPxCbIetbsy09b5GLmVzUNw1x1Q8daaUzzAt_sBeKW1nb6JXlSMZ8KyA_cMKsdJIuj9sAclkDeX4JAxHcym4Zk53eGxfpFFZxwf3O&usqp=CAc%22",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK6vgPMnNA73d6hGbcFp7_3zb94OcMwpmKuVDSEyXhPQ&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq4UhE3-yhSy4IKIzIhFvSonYbUAf1ZQaXn1NMskVBRA&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7fu6bl-gKo-ZwjsPCQ3Dqfs0qSLnx0PrT5XtsM5BK4Q&s=10"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://imgcentauro-a.akamaihd.net/1024x1024/99048801A3.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcYG2WOivZ045ATKWu5j0aQbmRIlfAsCZ8Z_HUBTk7Bg&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMpAO4bq-ll5duC7-_PuqFGqiiu63Ul9-Dez8efovA0A&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOmMkFGq3Vn2RatuAjRrfJv-grM2yxamXXcDIeJ1sHqw&s"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://images.tcdn.com.br/img/img_prod/311840/camiseta_adidas_logo_linear_feminina_cinza_escuro_6_20260105132934_1ec688448163.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFLgIT2LQQTWrolFMd4bDCEvUDjW-5I4_lhaCn-_1Qkw&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRperS7YiVjhk474ONKdwMFSImkiOgSGiVjqqZ_VfUjYQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyutxcwDlWEHjg9IoOpXsdB4yYqh1jThgmidivdt6ojw&s"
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
