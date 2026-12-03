import express from 'express';
import {
  getServices,
  getPlumbers,
  getLocations,
  createBooking,
  getBookingByCode,
  createApplication,
  calculateEstimate,
} from '../controllers/apiController.js';
import { getDbStatus } from '../config/db.js';

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Rikder International Plumbing API',
    database: getDbStatus() ? 'MongoDB Connected' : 'In-Memory Fallback Mode',
    timestamp: new Date().toISOString(),
  });
});

router.get('/services', getServices);
router.get('/plumbers', getPlumbers);
router.get('/locations', getLocations);
router.post('/bookings', createBooking);
router.get('/bookings/:code', getBookingByCode);
router.post('/applications', createApplication);
router.post('/estimate', calculateEstimate);

export default router;
