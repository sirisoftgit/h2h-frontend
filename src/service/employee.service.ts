// services/RoleService.ts
import { IResPagging } from "../model/common.model";
import {
  IEmployee,
  IEmployeePayload,
  IEmployeePosition,
  IEmployeePositionMeta,
  IEmployeePositionPayload,
} from "../model/employee.model";
import { api } from "./http.service";

const EmployeeService = {
  async getEmployee(): Promise<IResPagging<IEmployee>> {
    return api.post("/api/employee-role/getsome",{});
  },

  async getEmployeeById(employeeAccountCode: string): Promise<IEmployee> {
    return api.get(`/api/employee-role/${employeeAccountCode}`);
  },

  async postEmployee(payload: IEmployeePayload): Promise<IEmployee> {
    return api.post("/api/employee-role", payload);
  },

  async postEditEmployee(payload: IEmployeePayload): Promise<IEmployee> {
    return api.post("/api/employee-role/edit", payload);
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

  async getEmployeePosition(): Promise<IEmployeePosition[]> {
    return api.get("/api/employee-position");
  },

  async getEmployeePositionMeta(): Promise<IResPagging<IEmployeePosition>> {
    return api.post("/api/employee-position/getsome");
  },

  async deleteEmployeePosition(employeePositionId: number): Promise<void> {
    return api.delete(`/api/employee-position/${employeePositionId}`);
  },

  async deleteEmployee(employeeCode: string): Promise<void> {
    return api.delete(`/api/employee-role/${employeeCode}`);
  },
};

export default EmployeeService;
