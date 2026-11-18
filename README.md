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

### Ativar o painel administrativo

1. Configure o aplicativo Web Firebase em `.env.local`, seguindo os campos de `.env.example`, e habilite Authentication por e-mail/senha e Cloud Firestore.
2. Publique o conteúdo de `firestore.rules` em **Firestore → Regras**. Estas regras permitem consultar produtos e restringem alterações aos administradores.
3. Crie sua conta pelo site. Em **Authentication → Usuários**, copie o UID dessa conta.
4. No console do Firestore, crie a coleção `admins` e um documento cujo ID seja exatamente esse UID. Adicione o campo `enabled` do tipo **boolean**, com valor `true`. Apenas alguém com acesso ao console pode conceder essa permissão; clientes não podem se promover pelo site. Para revogar, altere o valor para `false`.
5. Entre com essa conta, abra `/admin` e importe os produtos atuais ou cadastre o primeiro produto. Depois da publicação, alterações aparecem nas páginas de produtos, detalhes e início. Mesmo que todos os produtos sejam excluídos, o catálogo permanece vazio.

As imagens por endereço não exigem Firebase Storage. As fotos de perfil continuam dependendo da configuração do Storage.

O checkout permanece demonstrativo: não processa pedidos nem pagamentos. Pedidos, frete e pagamento devem ser combinados diretamente com a loja.
