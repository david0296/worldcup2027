import { Router } from 'express';
import { getAllMatches } from '../controllers/matchController';

const router = Router();

router.get('/', getAllMatches);

export default router;