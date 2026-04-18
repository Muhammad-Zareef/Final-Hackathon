import express from 'express';
import {
  sendMessage,
  getConversation,
  getMyMessages,
  getUnreadCount
} from '../controllers/messageController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.use(protect);

router.post('/', sendMessage);
router.get('/conversation/:userId', getConversation);
router.get('/', getMyMessages);
router.get('/unread/count', getUnreadCount);

export default router;
