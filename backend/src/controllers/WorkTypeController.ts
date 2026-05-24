import { Request, Response } from 'express';
import { WorkTypeService } from '../services/WorkTypeService';
import { body, validationResult } from 'express-validator';

export class WorkTypeController {
  private workTypeService = new WorkTypeService();

  // Validation rules
  static validateWorkType = [
    body('name').notEmpty().withMessage('Name is required'),
    body('defaultUnit').optional().isString(),
  ];

  async getAllWorkTypes(req: Request, res: Response) {
    try {
      const workTypes = await this.workTypeService.getAllWorkTypes();
      res.json({ success: true, data: workTypes });
    } catch (error) {
      console.error('Error getting work types:', error);
      res.status(500).json({ success: false, message: 'Failed to get work types' });
    }
  }

  async createWorkType(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const workTypeData = {
        name: req.body.name,
        description: req.body.description,
        defaultUnit: req.body.defaultUnit,
      };

      const workType = await this.workTypeService.createWorkType(workTypeData);
      res.status(201).json({ success: true, data: workType });
    } catch (error) {
      console.error('Error creating work type:', error);
      res.status(500).json({ success: false, message: 'Failed to create work type' });
    }
  }
}