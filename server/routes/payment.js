const express = require('express');
const Stripe = require('stripe');
const { verifyToken } = require('../middleware/authMiddleware');
const { query } = require('../config/db');

const router = express.Router();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

router.post('/create-checkout-session', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const priceId = process.env.STRIPE_PRICE_ID;
    if (!priceId) {
      return res.status(500).json({ message: 'Stripe price not configured.' });
    }
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/pricing`,
      client_reference_id: String(userId),
      customer_email: req.user.email,
    });
    res.json({ url: session.url });
  } catch (err) {
    console.error('Checkout session error:', err);
    res.status(500).json({ message: 'Failed to create checkout session.' });
  }
});

module.exports = router;
