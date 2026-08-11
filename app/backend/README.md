# Backend: API de Produtos

Este diretório contém uma API simples em Node.js (sem TypeScript) que expõe um endpoint `GET /products` retornando produtos mockados.

Como rodar:

1. Instalar dependências:

```bash
npm install --prefix app/backend
```

2. Rodar em modo de produção:

```bash
npm --prefix app/backend start
```

ou em modo de desenvolvimento (recarregamento automático):

```bash
npm --prefix app/backend run dev
```

Exemplo de teste (após iniciar o servidor):

```bash
curl http://localhost:3000/products
```

Porta padrão: `3000`.
