import { Router } from 'express';
import { WorkTypeController } from '../controllers/WorkTypeController';

const router = Router();
const workTypeController = new WorkTypeController();

// GET /api/work-types - Get all work types
router.get('/', workTypeController.getAllWorkTypes.bind(workTypeController));

// POST /api/work-types - Create new work type
router.post(
  '/',
  WorkTypeController.validateWorkType,
  workTypeController.createWorkType.bind(workTypeController)
);

export default router;