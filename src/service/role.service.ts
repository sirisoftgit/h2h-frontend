// services/RoleService.ts
import { IMenuCategory } from "../model/menu.model";
import { IRoleData, IRolePayload } from "../model/role.model";
import { api } from "./http.service";

const RoleService = {
  async getAccessibleMenu(): Promise<IMenuCategory[]> {
    return api.get("/api/role/metadata");
  },

  async getRole(): Promise<IRoleData[]> {
    return api.get("/api/role");
  },

  async getRoleById(roleid: number): Promise<IRoleData> {
    return api.get(`/api/role/${roleid}`);
  },

  async postRole(payload:IRolePayload): Promise<IRoleData>{
    return api.post("/api/role",payload)
  },

  async deleteRole(roleid:number): Promise<IRoleData>{
    return api.delete(`/api/role/${roleid}`);
  }

};

export default RoleService;
