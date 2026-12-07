# Agropecuária Centenário

Site de catálogo de produtos agropecuários, com detalhes dos produtos, carrinho, cadastro e login.

Desenvolvido com React, Redux Toolkit, React Router, Bootstrap/Reactstrap e Firebase.

## Executar localmente

Com Node.js e npm instalados, execute na pasta do projeto:

```sh
npm ci
npm start
```

Acesse `http://localhost:3000`.

## Comandos

- `npm start`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção na pasta `build/`.
- `npm test`: inicia o executor de testes em modo interativo.

## Dados e compras

O catálogo é gerenciado em `/admin` e salvo no Cloud Firestore. Até a primeira publicação, o site usa os itens de demonstração de `src/assets/data/products.js`. O painel permite importar esses itens, adicionar produtos, editar preços e descrições, alterar a imagem por endereço HTTPS, marcar indisponibilidade e excluir produtos.

O checkout permanece demonstrativo: não processa pedidos nem pagamentos.
