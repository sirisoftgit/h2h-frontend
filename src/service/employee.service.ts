// services/RoleService.ts
import { IEmployee, IEmployeePayload } from "../model/employee.model";
import { api } from "./http.service";

const EmployeeService = {
  async getEmployee(): Promise<IEmployee[]> {
    return api.get("/api/employee-role/metadata");
  },
  async postEmployee(payload:IEmployeePayload): Promise<IEmployee>{
    return api.post("/api/employee-role",payload)
  }

};

export default EmployeeService;
