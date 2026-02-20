const express = require('express');
const { verifyToken } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { query } = require('../config/db');

const router = express.Router();

router.use(verifyToken);
router.use(adminOnly);

router.get('/users', async (req, res) => {
  try {
    const [rows] = await query(
      'SELECT id, name, email, phone, role, subscription, created_at FROM users ORDER BY created_at DESC'
    );
    res.json({ users: rows || [] });
  } catch (err) {
    console.error('Admin users error:', err);
    res.status(500).json({ message: 'Failed to fetch users.' });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const [[totalUsers]] = await query('SELECT COUNT(*) AS count FROM users');
    const [[premiumUsers]] = await query(
      "SELECT COUNT(*) AS count FROM users WHERE subscription = 'premium'"
    );
    const [[revenue]] = await query(
      'SELECT COALESCE(SUM(amount), 0) AS total FROM payments WHERE status = ?',
      ['completed']
    );
    const [[paymentCount]] = await query(
      'SELECT COUNT(*) AS count FROM payments WHERE status = ?',
      ['completed']
    );
    res.json({
      totalUsers: totalUsers?.count ?? 0,
      premiumUsers: premiumUsers?.count ?? 0,
      totalRevenue: revenue?.total ?? 0,
      paymentCount: paymentCount?.count ?? 0,
    });
  } catch (err) {
    console.error('Admin stats error:', err);
    res.status(500).json({ message: 'Failed to fetch stats.' });
  }
});

router.patch('/users/:id/promote', async (req, res) => {
  try {
    const targetId = parseInt(req.params.id, 10);
    if (req.user.id === targetId) {
      return res.status(400).json({ message: 'Cannot change your own role.' });
    }
    const [result] = await query('UPDATE users SET role = ? WHERE id = ?', [
      'admin',
      targetId,
    ]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.json({ message: 'User promoted to admin.' });
  } catch (err) {
    console.error('Promote error:', err);
    res.status(500).json({ message: 'Failed to promote user.' });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    const targetId = parseInt(req.params.id, 10);
    if (req.user.id === targetId) {
      return res.status(400).json({ message: 'Cannot delete your own account.' });
    }
    await query('DELETE FROM payments WHERE user_id = ?', [targetId]);
    const [result] = await query('DELETE FROM users WHERE id = ?', [targetId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.json({ message: 'User deleted.' });
  } catch (err) {
    console.error('Delete user error:', err);
    res.status(500).json({ message: 'Failed to delete user.' });
  }
});

router.get('/payments', async (req, res) => {
  try {
    const [rows] = await query(
      'SELECT p.id, p.user_id, p.stripe_session_id, p.amount, p.status, p.created_at, u.name, u.email FROM payments p LEFT JOIN users u ON p.user_id = u.id ORDER BY p.created_at DESC LIMIT 100'
    );
    res.json({ payments: rows || [] });
  } catch (err) {
    console.error('Admin payments error:', err);
    res.status(500).json({ message: 'Failed to fetch payments.' });
  }
});

module.exports = router;
