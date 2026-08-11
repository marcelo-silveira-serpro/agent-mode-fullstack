const express = require('express');
const cors = require('cors');
const productsRouter = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/products', productsRouter);

app.get('/', (req, res) => res.send('API de Produtos - rodando'));

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
