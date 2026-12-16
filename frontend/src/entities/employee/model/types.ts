export interface Employee {
  id: number;
  lastName: string;
  firstName: string;
  patronymic: string | null;
  position: string;
  department: {
    id: number;
    name: string;
  };
}

export interface EmployeeFilters {
  search?: string;
  departmentId?: number;
}
