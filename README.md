#  Códigos Uirapuru 01 | PW1

Repositório do grupo **[Códigos-Uirapuru01]** para a disciplina de **Programação Web I**. Aqui reunimos os códigos e projetos desenvolvidos durante as aulas.

##  Integrantes

- [Gustavo Aurudo 67676]
- [Maria Luiza Betinha]
- [Murilo Prado Betilson Da Silva]
- [Kaique Cidrack Jack Master]
- [Thiago Marley Marginal Jack]


**Turma:** [1DS]  
**Professor(a):** [Paulo Rogério e Sueli Muniz]

##  Projeto | Site de loja

O projeto reúne a loja MKG Sports, o catálogo por marca e as páginas de produto. A autenticação e o checkout são apenas demonstrativos, sem serviços externos.

| Tela | Situação |
| --- | --- |
| Login e cadastro | Interface criada; sem autenticação real |
| Página inicial e marcas | Catálogo navegável |
| Detalhes do produto | 32 produtos usando uma interface compartilhada |
| Carrinho e entrega | Fluxo demonstrativo conectado |
| Pagamento e confirmação | Etapas demonstrativas; sem cobrança real |

##  Tecnologias

- **HTML** para a estrutura das páginas
- **CSS** para o visual
- **JavaScript** para as interações

As páginas de produto usam os dados específicos de cada item em `js/product-data.js` e compartilham a interface em `Site-MKG Sports/JS/produto.js` e `Site-MKG Sports/CSS/produto.css`. O HTML carrega os arquivos de CSS e JavaScript separadamente; não há estilos ou scripts inline.

##  Estrutura do projeto

```text
Site-MKG Sports/
├── CSS/       # estilos da loja, do produto e do checkout
├── Html/      # login, catálogo, marcas e checkout
├── JS/        # scripts compartilhados por página
└── img/       # imagens da marca
Produtos (Destaques da Loja)/
Produtos Adidas/
Produtos Nike/
Produtos Puma/
Produtos Umbro/ # cada produto tem index.html e js/product-data.js
Tela-De-Login-E-Cadastro-PW1/
├── CSS/
├── Html/
└── JS/
```

## ▶ Como abrir o site

1. Baixe ou clone este repositório.
2. Entre na pasta `Tela-De-Login-E-Cadastro-PW1`.
3. Abra `Html/index.html` no navegador para ver a tela de login e cadastro.