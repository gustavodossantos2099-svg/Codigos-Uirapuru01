
const productData = {
  id: "mkg-001",
  brand: "MKG Sports",
  name: "Bola de Volei Official ",
  sku: "MKG-RUN-001",
  shortDescription: "Bola de volei oficial com alta qualidade e durabilidade.",
  description: "Bola de volei oficial com alta qualidade e durabilidade, ideal para treinos e competições. Disponível em várias cores e tamanhos.",
  price: 49.99,
  originalPrice: 79.99,
  discount: null,                       
  installments: { max: 10, interestFree: true },
  rating: null, reviewCount: 0,         
  stock: 20,                            
  maxPerOrder: 5,
  videos: [],                          
  colors: [
    { name: "Bola de Quadra",  skuSuffix: "PT", images: [
      "https://americanas.vtexassets.com/arquivos/ids/37444233/Bola-De-Volei-Oficial-Quadra-Voleibol-Original-FIVB-V335W-Mikasa.png?v=639130642041700000",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkUT_dF0s9PBhwS8xNMhNUamoTcRLxC_6Z6pQJ_2WhqA&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr2Lwpiqc4pvo5Sm_tTEK_ziGjOZuqDv3K0W7f-WrtFykWlZOXE1pA2xo&s=10",
      "https://imgcentauro-a.akamaihd.net/1024x1024/989299E0A2.jpg"
    ]},

    { name: "Bola de Areia", skuSuffix: "BR", images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiu-AReZIkkjMA64E6lbHAx4eWMs-lQhuRBBwi5L1GjR-_xtP6g5j0rDs&s=10",
      "https://images.tcdn.com.br/img/img_prod/463832/bola_oficial_de_volei_de_praia_mikasa_bv550_padrao_fivb_706_1_b0785ccbab1b499140c7425bcea15b1f.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRosVpysalY2W1pl1fmUoCKgzFyejIvPBsMEsmtDcfqowgxk3CPizhw9rii&s=10",
      "https://http2.mlstatic.com/D_NQ_NP_992731-MLB100583835941_122025-O.webp"
    ]},

  ],

  sizes: ["Quadra","Areia"].map(s => ({ size: s, available: ![41,48].includes(s) })),
  sizeChart: { headers: ["Tamanho BR","Comprimento do corpo (cm)"], 
 rows: [
  ["Vôlei de Quadra", "Tamanho 5", "65–67 cm"],
  ["Vôlei de Praia (Areia)", "Tamanho 5", "66–68 cm"]
]},

  specifications: [
    { title: "Material", value: "borracha, poliuretano (PU), poliéster e etileno vinil acetato (EVA)" },
    { title: "Indicação", value: "Voleibol" },
    { title: "Tecnologia", value: "Costura à máquina" },
  ],

  
  categories: ["Black Friday","Esportes","Homens","Mulheres","Infantil","Calçados","Roupas","Corrida","Futebol","Basquete","Suplementos","Marcas","Outlet"],
  related: []                          
};
