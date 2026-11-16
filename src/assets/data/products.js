export const categories = [
  {
    "id": "insumos",
    "label": "Insumos Agrícolas e de Cultivo",
    "icon": "ri-seedling-line"
  },
  {
    "id": "veterinaria",
    "label": "Linha Veterinária e Saúde Animal",
    "icon": "ri-heart-pulse-line"
  },
  {
    "id": "petshop",
    "label": "Pet Shop (Cães e Gatos)",
    "icon": "ri-heart-line"
  },
  {
    "id": "jardinagem",
    "label": "Jardinagem e Paisagismo",
    "icon": "ri-plant-line"
  },
  {
    "id": "equipamentos",
    "label": "Equipamentos, EPIs e Ferragens",
    "icon": "ri-tools-line"
  }
];

const products = [
  {
    "id": "01",
    "productName": "Ração para cães adultos · 15 kg",
    "category": "petshop",
    "price": 129.9,
    "imgUrl": "/agro/racao.svg",
    "shortDesc": "Nutrição para o dia a dia do seu cão. Consulte a composição e a indicação na embalagem.",
    "description": "Nutrição para o dia a dia do seu cão. Consulte a composição e a indicação na embalagem. Imagem ilustrativa. Produto e preço de demonstração; confirme marca, medidas e disponibilidade com a Agropecuária Centenário antes de comprar.",
    "reviews": [],
    "avgRating": 0
  },
  {
    "id": "02",
    "productName": "Sementes de hortaliças · kit horta",
    "category": "insumos",
    "price": 19.9,
    "imgUrl": "/agro/sementes.svg",
    "shortDesc": "Uma seleção ilustrativa de sementes para começar a sua horta. Consulte as variedades disponíveis.",
    "description": "Uma seleção ilustrativa de sementes para começar a sua horta. Consulte as variedades disponíveis. Imagem ilustrativa. Produto e preço de demonstração; confirme marca, medidas e disponibilidade com a Agropecuária Centenário antes de comprar.",
    "reviews": [],
    "avgRating": 0
  },
  {
    "id": "03",
    "productName": "Regador para jardim · 5 litros",
    "category": "jardinagem",
    "price": 34.9,
    "imgUrl": "/agro/regador.svg",
    "shortDesc": "Praticidade para regar vasos, canteiros e pequenas hortas.",
    "description": "Praticidade para regar vasos, canteiros e pequenas hortas. Imagem ilustrativa. Produto e preço de demonstração; confirme marca, medidas e disponibilidade com a Agropecuária Centenário antes de comprar.",
    "reviews": [],
    "avgRating": 0
  },
  {
    "id": "04",
    "productName": "Pá de jardinagem com cabo",
    "category": "equipamentos",
    "price": 29.9,
    "imgUrl": "/agro/ferramentas.svg",
    "shortDesc": "Uma ferramenta para preparar a terra e cuidar dos seus canteiros.",
    "description": "Uma ferramenta para preparar a terra e cuidar dos seus canteiros. Imagem ilustrativa. Produto e preço de demonstração; confirme marca, medidas e disponibilidade com a Agropecuária Centenário antes de comprar.",
    "reviews": [],
    "avgRating": 0
  },
  {
    "id": "05",
    "productName": "Ração para aves · 5 kg",
    "category": "veterinaria",
    "price": 32.9,
    "imgUrl": "/agro/racao.svg",
    "shortDesc": "Opção para a alimentação das aves. Confirme a formulação adequada à espécie e à fase de criação.",
    "description": "Opção para a alimentação das aves. Confirme a formulação adequada à espécie e à fase de criação. Imagem ilustrativa. Produto e preço de demonstração; confirme marca, medidas e disponibilidade com a Agropecuária Centenário antes de comprar.",
    "reviews": [],
    "avgRating": 0
  },
  {
    "id": "06",
    "productName": "Sementes de girassol · envelope",
    "category": "insumos",
    "price": 8.5,
    "imgUrl": "/agro/sementes.svg",
    "shortDesc": "Para trazer mais cor ao jardim. Siga as orientações de plantio da embalagem.",
    "description": "Para trazer mais cor ao jardim. Siga as orientações de plantio da embalagem. Imagem ilustrativa. Produto e preço de demonstração; confirme marca, medidas e disponibilidade com a Agropecuária Centenário antes de comprar.",
    "reviews": [],
    "avgRating": 0
  },
  {
    "id": "07",
    "productName": "Substrato para plantas · 5 kg",
    "category": "jardinagem",
    "price": 24.9,
    "imgUrl": "/agro/substrato.svg",
    "shortDesc": "Para o preparo de vasos e canteiros. Consulte a composição e a aplicação recomendada.",
    "description": "Para o preparo de vasos e canteiros. Consulte a composição e a aplicação recomendada. Imagem ilustrativa. Produto e preço de demonstração; confirme marca, medidas e disponibilidade com a Agropecuária Centenário antes de comprar.",
    "reviews": [],
    "avgRating": 0
  },
  {
    "id": "08",
    "productName": "Kit de ferramentas para horta",
    "category": "equipamentos",
    "price": 59.9,
    "imgUrl": "/agro/ferramentas.svg",
    "shortDesc": "Utensílios para auxiliar no plantio e na manutenção da horta.",
    "description": "Utensílios para auxiliar no plantio e na manutenção da horta. Imagem ilustrativa. Produto e preço de demonstração; confirme marca, medidas e disponibilidade com a Agropecuária Centenário antes de comprar.",
    "reviews": [],
    "avgRating": 0
  }
];
export const categoryLabel = id => categories.find(item => item.id === id)?.label || id;
export default products;
