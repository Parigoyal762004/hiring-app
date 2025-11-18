import express from 'express';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Protected route: Get user info
router.get('/me', verifyToken, (req, res) => {
  const user = req.user;
  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  });
});

export { router as dashboardRouter };
