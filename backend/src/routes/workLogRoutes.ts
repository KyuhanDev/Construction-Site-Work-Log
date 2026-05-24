import { Router } from 'express';
import { WorkLogController } from '../controllers/WorkLogController';

const router = Router();
const workLogController = new WorkLogController();

// GET /api/work-logs - Get all work logs (with optional filtering)
router.get('/', workLogController.getAllWorkLogs.bind(workLogController));

// GET /api/work-logs/:id - Get specific work log
router.get('/:id', workLogController.getWorkLogById.bind(workLogController));

// POST /api/work-logs - Create new work log
router.post(
  '/',
  WorkLogController.validateWorkLog,
  workLogController.createWorkLog.bind(workLogController)
);

// PUT /api/work-logs/:id - Update work log
router.put(
  '/:id',
  WorkLogController.validateWorkLog,
  workLogController.updateWorkLog.bind(workLogController)
);

// DELETE /api/work-logs/:id - Delete work log
router.delete('/:id', workLogController.deleteWorkLog.bind(workLogController));

export default router;