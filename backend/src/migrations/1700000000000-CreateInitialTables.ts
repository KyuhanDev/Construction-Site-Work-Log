import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateInitialTables1700000000000 implements MigrationInterface {
  name = 'CreateInitialTables1700000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create work_types table
    await queryRunner.query(`
      CREATE TABLE work_types (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL UNIQUE,
        description TEXT,
        default_unit VARCHAR(20)
      )
    `);

    // Create work_logs table
    await queryRunner.query(`
      CREATE TABLE work_logs (
        id SERIAL PRIMARY KEY,
        work_date DATE NOT NULL,
        work_type VARCHAR(100) NOT NULL,
        volume DECIMAL(10, 2) NOT NULL,
        unit VARCHAR(20) NOT NULL,
        worker_name VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Insert initial work types
    await queryRunner.query(`
      INSERT INTO work_types (name, description, default_unit) VALUES
      ('Кладка перегородок', 'Кирпичная кладка внутренних перегородок', 'м³'),
      ('Монтаж опалубки', 'Установка опалубки для бетонных работ', 'м²'),
      ('Бетонирование', 'Заливка бетона в опалубку', 'м³'),
      ('Армирование', 'Установка арматурного каркаса', 'т'),
      ('Штукатурные работы', 'Выравнивание стен штукатуркой', 'м²'),
      ('Малярные работы', 'Покраска поверхностей', 'м²'),
      ('Электромонтажные работы', 'Прокладка электрических сетей', 'м'),
      ('Сантехнические работы', 'Установка сантехнического оборудования', 'шт')
    `);

    // Insert sample work logs
    await queryRunner.query(`
      INSERT INTO work_logs (work_date, work_type, volume, unit, worker_name) VALUES
      ('2024-01-15', 'Кладка перегородок', 24.5, 'м³', 'Иванов Иван Иванович'),
      ('2024-01-16', 'Монтаж опалубки', 120.0, 'м²', 'Петров Петр Петрович'),
      ('2024-01-17', 'Бетонирование', 45.0, 'м³', 'Сидоров Сидор Сидорович'),
      ('2024-01-18', 'Армирование', 3.2, 'т', 'Кузнецов Алексей Владимирович'),
      ('2024-01-19', 'Штукатурные работы', 85.0, 'м²', 'Смирнова Анна Сергеевна')
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE work_logs`);
    await queryRunner.query(`DROP TABLE work_types`);
  }
}