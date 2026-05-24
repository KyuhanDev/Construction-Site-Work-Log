import { Request, Response } from 'express';
import { WorkLogService } from '../services/WorkLogService';
import { body, validationResult } from 'express-validator';

export class WorkLogController {
  private workLogService = new WorkLogService();

  // Validation rules
  static validateWorkLog = [
    body('workDate').isISO8601().toDate().withMessage('Valid date is required'),
    body('workType').notEmpty().withMessage('Work type is required'),
    body('volume').isFloat({ gt: 0 }).withMessage('Volume must be a positive number'),
    body('unit').notEmpty().withMessage('Unit is required'),
    body('workerName').notEmpty().withMessage('Worker name is required'),
  ];

  async getAllWorkLogs(req: Request, res: Response) {
    try {
      const filters = {
        startDate: req.query.startDate as string,
        endDate: req.query.endDate as string,
        workType: req.query.workType as string,
        workerName: req.query.workerName as string,
      };

      const workLogs = await this.workLogService.getAllWorkLogs(filters);
      res.json({ success: true, data: workLogs });
    } catch (error) {
      console.error('Error getting work logs:', error);
      res.status(500).json({ success: false, message: 'Failed to get work logs' });
    }
  }

  async getWorkLogById(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const workLog = await this.workLogService.getWorkLogById(id);

      if (!workLog) {
        return res.status(404).json({ success: false, message: 'Work log not found' });
      }

      res.json({ success: true, data: workLog });
    } catch (error) {
      console.error('Error getting work log:', error);
      res.status(500).json({ success: false, message: 'Failed to get work log' });
    }
  }

  async createWorkLog(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const workLogData = {
        workDate: new Date(req.body.workDate),
        workType: req.body.workType,
        volume: parseFloat(req.body.volume),
        unit: req.body.unit,
        workerName: req.body.workerName,
      };

      const workLog = await this.workLogService.createWorkLog(workLogData);
      res.status(201).json({ success: true, data: workLog });
    } catch (error) {
      console.error('Error creating work log:', error);
      res.status(500).json({ success: false, message: 'Failed to create work log' });
    }
  }

  async updateWorkLog(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const id = parseInt(req.params.id);
      const workLogData = {
        workDate: new Date(req.body.workDate),
        workType: req.body.workType,
        volume: parseFloat(req.body.volume),
        unit: req.body.unit,
        workerName: req.body.workerName,
      };

      const workLog = await this.workLogService.updateWorkLog(id, workLogData);
      
      if (!workLog) {
        return res.status(404).json({ success: false, message: 'Work log not found' });
      }

      res.json({ success: true, data: workLog });
    } catch (error) {
      console.error('Error updating work log:', error);
      res.status(500).json({ success: false, message: 'Failed to update work log' });
    }
  }

  async deleteWorkLog(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const deleted = await this.workLogService.deleteWorkLog(id);

      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Work log not found' });
      }

      res.json({ success: true, message: 'Work log deleted successfully' });
    } catch (error) {
      console.error('Error deleting work log:', error);
      res.status(500).json({ success: false, message: 'Failed to delete work log' });
    }
  }
}