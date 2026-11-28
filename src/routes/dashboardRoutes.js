import express from 'express';
import { obterMetricas } from '../controllers/dashboardController.js';

const router = express.Router();

// GET /api/dashboard
router.get('/', obterMetricas);

export default router;