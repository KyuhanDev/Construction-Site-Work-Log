import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('work_types')
export class WorkType {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100, unique: true })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ length: 20, nullable: true })
  defaultUnit?: string;
}