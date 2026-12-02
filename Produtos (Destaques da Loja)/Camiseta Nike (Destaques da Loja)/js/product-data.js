
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Camisa Nike",
  sku: "MKG-RUN-001",
  shortDescription: "Camisa leve com tecnologia de respirabilidade.",
  description: "Camisa com tecnologia de respirabilidade, ideal para treinos em ambientes frios. Disponível em várias cores e tamanhos.",
  price: 149.90,
  originalPrice: 199.90,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Preto",  skuSuffix: "PT", images: [
      "https://images.tcdn.com.br/img/img_prod/810793/camiseta_nike_dri_fit_park_hv8173_010_masculino_preto_13259_1_f1245f0bd6d308860b07801d17095a4d_20260811171740.jpg",
      "https://imgcentauro-a.akamaihd.net/1300x1300/98488602A3.jpg",
      "https://imgcentauro-a.akamaihd.net/1024x1024/97743002A6.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgUfIH4U5iSjaeAFAH87YecwR9h1bzwh0h-U8snnlX3A&s"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0GfrPVsIr0hfH_nIMwFz6erG84MrJYplX1OG6Y9hqEr5EBlxCejWUBDHC&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_ta8h6pL64yw2UPU554qN8RiNQBncV0dWAMOBJQ6pHQ&s",
      "https://imgnike-a.akamaihd.net/768x768/09514951A2.jpg",
      "https://static.ferju.com.br/public/ferju/imagens/produtos/camiseta-dry-fit-slim-unissex-hv8173-nike-branco-69b45ed71aea2.jpg"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://static.prospin.com.br/media/catalog/product/cache/93a5fba9ddc4dcf196f13306478d29a3/i/o/io1425-084-camiseta-nike-dri-fit-flex-masc-cinza-d1.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6fl0565pyBk-JLSaiaOSrvMs2hmwBpdvQiG_eEzvzCg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVP4BY65NSuqPcvwkpb4WJGIRPgwcNE9uX5bXPDYU02X5jp9AtlF_jV88&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw6K3JGNAiYp8oyFM1qvGeQgLt39bOfTAFXKT8xSz1Mw&s=10"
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
