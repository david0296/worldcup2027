import { Router } from 'express';
import { getAllGroupStandings, getGroupStandingByGroup, getGroupStandingById } from '../controllers/groupStandingController';

const router = Router();

router.get('/', getAllGroupStandings);
router.get('/byGroup/:groupId', getGroupStandingByGroup);
router.get('/:id', getGroupStandingById);

export default router;