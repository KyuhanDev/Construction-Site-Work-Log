import { AppDataSource } from '../config/data-source';
import { WorkLog } from '../models/WorkLog';
import { Between, FindOptionsWhere, Like } from 'typeorm';

export class WorkLogService {
  private workLogRepository = AppDataSource.getRepository(WorkLog);

  async getAllWorkLogs(filters?: {
    startDate?: string;
    endDate?: string;
    workType?: string;
    workerName?: string;
  }) {
    const where: FindOptionsWhere<WorkLog> = {};

    if (filters?.startDate && filters?.endDate) {
      where.workDate = Between(new Date(filters.startDate), new Date(filters.endDate));
    } else if (filters?.startDate) {
      where.workDate = Between(new Date(filters.startDate), new Date());
    }

    if (filters?.workType) {
      where.workType = Like(`%${filters.workType}%`);
    }

    if (filters?.workerName) {
      where.workerName = Like(`%${filters.workerName}%`);
    }

    return await this.workLogRepository.find({
      where,
      order: { workDate: 'DESC' },
    });
  }

  async getWorkLogById(id: number) {
    return await this.workLogRepository.findOne({ where: { id } });
  }

  async createWorkLog(workLogData: Partial<WorkLog>) {
    const workLog = this.workLogRepository.create(workLogData);
    return await this.workLogRepository.save(workLog);
  }

  async updateWorkLog(id: number, workLogData: Partial<WorkLog>) {
    await this.workLogRepository.update(id, workLogData);
    return await this.getWorkLogById(id);
  }

  async deleteWorkLog(id: number) {
    const result = await this.workLogRepository.delete(id);
    return result.affected !== 0;
  }
}