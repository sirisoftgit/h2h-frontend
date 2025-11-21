// services/RoleService.ts
import { get } from "http";
import {
  IEmployee,
  IEmployeePayload,
  IEmployeePosition,
  IEmployeePositionMeta,
  IEmployeePositionPayload,
} from "../model/employee.model";
import { api } from "./http.service";

const EmployeeService = {
  async getEmployee(): Promise<IEmployee[]> {
    return api.get("/api/employee-role");
  },

  async getEmployeeById(employeeAccountCode: string): Promise<IEmployee> {
    return api.get(`/api/employee-role/${employeeAccountCode}`);
  },

  async postEmployee(payload: IEmployeePayload): Promise<IEmployee> {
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
    return api.put(`/api/employee-position`, payload);
  },

  async getEmployeePosition(): Promise<IEmployeePosition[]> {
    return api.get("/api/employee-position");
  },

  async getEmployeePositionMeta(): Promise<IEmployeePositionMeta> {
    return api.get("/api/employee-position/metadata");
  },

  async deleteEmployeePosition(employeePositionId: number): Promise<void> {
    return api.delete(`/api/employee-position/delete/${employeePositionId}`);
  },

  async deleteEmployee(employeeCode: string): Promise<void>{
    return api.delete(`/api/employee-role/${employeeCode}`)
  },
};

export default EmployeeService;
