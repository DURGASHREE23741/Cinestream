require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const moviesRoutes = require('./routes/movies');
const paymentRoutes = require('./routes/payment');
const adminRoutes = require('./routes/admin');
const Stripe = require('stripe');
const { query } = require('./config/db');

const app = express();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));

// Stripe webhook must receive raw body — mount before express.json()
app.use(
  '/api/payment/webhook',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;
    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.error('Webhook signature verification failed:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const userId = session.client_reference_id;
      const sessionId = session.id;
      const amount = session.amount_total || 0;
      try {
        await query('UPDATE users SET subscription = ? WHERE id = ?', ['premium', userId]);
        await query(
          'INSERT INTO payments (user_id, stripe_session_id, amount, status) VALUES (?, ?, ?, ?)',
          [userId, sessionId, amount, 'completed']
        );
      } catch (dbErr) {
        console.error('Webhook DB update error:', dbErr);
      }
    }
    res.json({ received: true });
  }
);

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/movies', moviesRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
