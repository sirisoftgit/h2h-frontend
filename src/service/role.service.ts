// services/RoleService.ts
import { IMenuCategory } from "../model/menu.model";
import { IRoleData, IRolePayload } from "../model/role.model";
import { api } from "./http.service";

const RoleService = {
  async getAccessibleMenu(): Promise<IMenuCategory[]> {
    return api.get("/api/menu/accessable");
  },

  async getRole(): Promise<IRoleData[]> {
    return api.get("/api/role");
  },

  async postRole(payload:IRolePayload): Promise<unknown>{
    return api.post("/api/role/save",payload)
  }
};

export default RoleService;
