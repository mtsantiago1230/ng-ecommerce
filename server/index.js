const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Endpoint mock: devuelve URL simulada de Stripe Checkout
app.post('/create-checkout-session', (req, res) => {
  // En producción, usaría Stripe SDK con process.env.STRIPE_SECRET_KEY
  const { items } = req.body || {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'No items' });
  }
  // Simular URL de sesión
  return res.json({ url: 'https://checkout.stripe.com/pay/cs_test_mock' });
});

const port = process.env.PORT || 4242;
app.listen(port, () => console.log(`Stripe mock server listening on ${port}`));
