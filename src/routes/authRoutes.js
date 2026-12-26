import express from 'express'
import { loginUser, authenticatedUser} from '../controllers/authControllers.js';

const router = express.Router();

router.post('/login', loginUser);
router.post('/status', authenticatedUser);

export default router