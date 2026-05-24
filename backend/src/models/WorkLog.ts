import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('work_logs')
export class WorkLog {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'date' })
  workDate!: Date;

  @Column({ length: 100 })
  workType!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  volume!: number;

  @Column({ length: 20 })
  unit!: string;

  @Column({ length: 100 })
  workerName!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}