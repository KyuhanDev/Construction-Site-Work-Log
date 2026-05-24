import { AppDataSource } from '../config/data-source';
import { WorkType } from '../models/WorkType';

export class WorkTypeService {
  private workTypeRepository = AppDataSource.getRepository(WorkType);

  async getAllWorkTypes() {
    return await this.workTypeRepository.find({ order: { name: 'ASC' } });
  }

  async getWorkTypeById(id: number) {
    return await this.workTypeRepository.findOne({ where: { id } });
  }

  async createWorkType(workTypeData: Partial<WorkType>) {
    const workType = this.workTypeRepository.create(workTypeData);
    return await this.workTypeRepository.save(workType);
  }

  async updateWorkType(id: number, workTypeData: Partial<WorkType>) {
    await this.workTypeRepository.update(id, workTypeData);
    return await this.getWorkTypeById(id);
  }

  async deleteWorkType(id: number) {
    const result = await this.workTypeRepository.delete(id);
    return result.affected !== 0;
  }
}