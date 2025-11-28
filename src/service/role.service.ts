// services/RoleService.ts
import { IMenuCategory } from "../model/menu.model";
import { IRoleData, IRoleGetEditResponse, IRolePayload } from "../model/role.model";
import { api } from "./http.service";

const RoleService = {
  async getAccessibleMenu(): Promise<IRoleGetEditResponse> {
    return api.get("/api/role/create");
  },

  async getRole(): Promise<IRoleData[]> {
    return api.get("/api/role");
  },

  async getRoleById(roleid: number): Promise<IRoleGetEditResponse> {
    return api.get(`/api/role/edit/${roleid}`);
  },

  async postRole(payload:IRolePayload): Promise<IRoleData>{
    return api.post("/api/role",payload)
  },

  async deleteRole(roleid:number): Promise<IRoleData>{
    return api.delete(`/api/role/${roleid}`);
  }

};

export default RoleService;
