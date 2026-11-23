// Atualiza apenas as ilustrações antigas; imagens cadastradas pela loja são preservadas.
const images = Object.fromEntries(["regador", "substrato", "ferramentas", "sementes", "racao"].map(name => [
  `/agro/${name}.svg`, `/agro/products/${name}.jpg`,
]));
export const productImage = source => images[source] || source;
