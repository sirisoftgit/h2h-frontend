// services/RoleService.ts
import { IPaggingSearch, IResPagging } from "../model/common.model";
import {
  IEmployee,
  IEmployeePayload,
  IEmployeePosition,
  IEmployeePositionPayload,
} from "../model/employee.model";
import { IRoleData } from "../model/role.model";
import { api } from "./http.service";

const EmployeeService = {
  async getEmployeeSearch(pagging: IPaggingSearch): Promise<IResPagging<IEmployee>> {
    return api.post("/api/employee-role/getsome", { ...pagging, });
  },

  async postEmployee(payload: IEmployeePayload): Promise<IEmployee> {
    return api.post("/api/employee-role", payload);
  },

  async putEmployee(payload: IEmployeePayload): Promise<IEmployee> {
    return api.put("/api/employee-role", payload);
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
    return api.put(`/api/employee-position`, payload);
  },

  async getEmployeePositionSearch(pagging: IPaggingSearch): Promise<IResPagging<IEmployeePosition>> {
    return api.post("/api/employee-position/getsome", { ...pagging });
  },

  async deleteEmployeePosition(employeePositionId: number): Promise<void> {
    return api.delete(`/api/employee-position/${employeePositionId}`);
  },

  async deleteEmployee(employeeRoleId: number): Promise<void> {
    return api.delete(`/api/employee-role/${employeeRoleId}`);
  },

  //get Dropdown
  async getEmployeePositionCreateDropdown(): Promise<{employeePosition:IEmployeePosition[],role:IRoleData[]}> {
    return api.get(`/api/employee-position/create`);
  },

  async getEmployeePositionEditDropdown(employeePositionId:number): Promise<{employeePosition:IEmployeePosition,role:IRoleData[]}> {
    return api.get(`/api/employee-position/edit/${employeePositionId}`);
  },

  async getEmployeeCreateDropdown(): Promise<{employeePosition:IEmployee[],role:IRoleData[]}> {
    return api.get(`/api/employee-role/create`);
  },

  async getEmployeeEditDropdown(employeePositionId:number): Promise<{employeePosition:IEmployee,role:IRoleData[]}> {
    return api.get(`/api/employee-role/edit/${employeePositionId}`);
  },
};

export default EmployeeService;
