import express from 'express';
import {
  createRequest,
  getAllRequests,
  getRequestById,
  updateRequest,
  interestedInRequest,
  markAsSolved,
  deleteRequest
} from '../controllers/requestController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', getAllRequests);
router.post('/', protect, createRequest);
router.get('/:id', getRequestById);
router.put('/:id', protect, updateRequest);
router.post('/:id/interested', protect, interestedInRequest);
router.put('/:id/solve', protect, markAsSolved);
router.delete('/:id', protect, deleteRequest);

export default router;
