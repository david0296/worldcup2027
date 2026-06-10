import { Router } from 'express';
import { getAllGroups, getGroupById } from '../controllers/groupController';

const router = Router();

router.get('/', getAllGroups);
router.get('/:id', getGroupById);

export default router;