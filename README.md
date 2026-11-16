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

## Configurar o Firebase

Para utilizar cadastro e login, configure seu projeto Firebase em `src/firebase.config.js` e habilite:

- Authentication com e-mail e senha.
- Cloud Firestore para os dados dos usuários.
- Storage para as fotos de perfil.

Configure as regras de acesso do Firestore e do Storage para permitir as operações dos usuários autenticados.

## Comandos

- `npm start`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção na pasta `build/`.
- `npm test`: inicia o executor de testes em modo interativo.

## Dados e compras

O catálogo é definido em `src/assets/data/products.js`. O checkout é demonstrativo: não processa pedidos nem pagamentos. Pedidos, frete e pagamento devem ser combinados diretamente com a loja.
