const cors = require('cors');
const express = require('express');
const helmet = require('helmet');

const app = express();
const port = process.env.PORT || 8080;
const corsOrigin = process.env.CORS_ORIGIN || '*';

app.use(helmet());
app.use(cors({ origin: corsOrigin }));
app.use(express.json());

app.get('/', (_req, res) => {
  res.send('Hello from Adios CORS API');
});

app.get('/healthz', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/products', (_req, res) => {
  res.json([{ id: 'prod_1', name: 'Starter', price_cents: 1900 }]);
});

if (require.main === module) {
  app.listen(port, () => {
    console.log('API listening on ' + port);
  });
}

module.exports = app;
