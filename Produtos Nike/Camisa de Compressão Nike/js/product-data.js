
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Camisa de Compressão Nike",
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
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTut19fyivFCP_JNdCxV-3no3ldkBgy0GPOY5SrAVgdLA&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6TFL3ZccvZl2LPvep493OYHMqPEsadA76niDtS0UELw&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR80sZA4l2iaB3AuYhFDCZvN2Z5a_OWKU1oXhW0xmj5Gg&s=10",
      "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQHQI85eZlxAl11QgDtM9JOSSHnOJ4V5zqIOIivlBxbgmtL7G4c5PS45Df1UbgHdAZ7FcBCMR9AAOMI-LhQDKjYi0Qs-HRQS4YQaeZysT8-CxMor7cH3z4PbWdXSWrVDIwGHRq0BCc&usqp=CAc%22"
    ] },

    { name: "Branco", skuSuffix: "BR", images: [
      "https://http2.mlstatic.com/D_NQ_NP_828146-MLB83791839734_042025-O.webp",
      "https://imgcentauro-a.akamaihd.net/1300x1300/M0Q9P001A4.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStkyfk-o9iNJUeXRvXoaqv3P_3SGC5bMJW_8O6gQVC5ma7HemayWUJ8P0&s=10",
      "https://photos.enjoei.com.br/camisa-compressao-branco-nike-pro-dri-fit-tamanho-m-96843229/800x800/czM6Ly9waG90b3MuZW5qb2VpLmNvbS5ici9wcm9kdWN0cy8zMTUyMDc1Ni9lYzM4OTk1MTc2NGI3ZWE3NzBhMDEwZmJjYmM1MmUwNy5qcGc"
    ], },

    { name: "Cinza",   skuSuffix: "RX", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8SkRPSNCLs_3q-MxHBjQeeqnecJZGkVchM1oQt-RwFoL6eaS0w1BKH0mg&s=10",
      "https://i.promobit.com.br/268/146811474515547767036811611300.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSArfvDErRwk2z-ETGjTIhH9cNDYTtNaU0F_9__cJoWkQ&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWJ8asQhq1-3WC7K6fHTGzksOPRyFUcbNOYXvKPg0Ibw&s=10"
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
