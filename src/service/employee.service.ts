// services/RoleService.ts
import { IPaggingSearch, IResPagging } from "../model/common.model";
import {
  IEmployee,
  IEmployeePayload,
  IEmployeePosition,
  IEmployeePositionPayload,
} from "../model/employee.model";
import { api } from "./http.service";

const EmployeeService = {
  async getEmployee(pagging: IPaggingSearch): Promise<IResPagging<IEmployee>> {
    return api.post("/api/employee-role/getsome",{...pagging,});
  },

  async getEmployeeById(employeeAccountCode: string): Promise<IEmployee> {
    return api.get(`/api/employee-role/${employeeAccountCode}`);
  },

  async postEmployee(payload: IEmployeePayload): Promise<IEmployee> {
    return api.post("/api/employee-role", payload);
  },

  async postEditEmployee(payload: IEmployeePayload): Promise<IEmployee> {
    return api.post("/api/employee-role", payload);
  },
  async postEmployeePosition(
    payload: IEmployeePositionPayload
  ): Promise<IEmployeePosition> {
    return api.post("/api/employee-position", payload);
  },

  async putEmployeePosition(
    payload: IEmployeePositionPayload
  ): Promise<IEmployeePosition> {
    return api.post(`/api/employee-position/edit`, payload);
  },

  async getEmployeePosition(pagging: IPaggingSearch): Promise<IResPagging<IEmployeePosition>> {
    return api.post("/api/employee-position/getsome",{...pagging});
  },

  async getEmployeePositionSearch(): Promise<IResPagging<IEmployeePosition>> {
    return api.post("/api/employee-position/getsome",{});
  },

  async deleteEmployeePosition(employeePositionId: number): Promise<void> {
    return api.delete(`/api/employee-position/${employeePositionId}`);
  },

  async deleteEmployee(employeeCode: string): Promise<void> {
    return api.delete(`/api/employee-role/${employeeCode}`);
  },
};

export default EmployeeService;
