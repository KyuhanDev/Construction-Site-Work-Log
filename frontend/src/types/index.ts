export interface WorkLog {
  id: number;
  workDate: string;
  workType: string;
  volume: number;
  unit: string;
  workerName: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkType {
  id: number;
  name: string;
  description?: string;
  defaultUnit?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface WorkLogFilters {
  startDate?: string;
  endDate?: string;
  workType?: string;
  workerName?: string;
}

export interface WorkLogFormData {
  workDate: string;
  workType: string;
  volume: number;
  unit: string;
  workerName: string;
}