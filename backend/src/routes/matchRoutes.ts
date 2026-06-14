import { Router } from 'express';
import { getAllMatches, updateMatchById } from '../controllers/matchController';

const router = Router();

router.get('/', getAllMatches);
router.put('/:id', updateMatchById);

export default router;