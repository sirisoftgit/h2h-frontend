// services/RoleService.ts
import { IPaggingSearch, IResPagging } from "../model/common.model";
import { IMenuCategory } from "../model/menu.model";
import {
  IRoleData,
  IRoleGetEditResponse,
  IRolePayload,
} from "../model/role.model";
import { api } from "./http.service";

const RoleService = {
  async getAccessibleMenu(): Promise<IRoleGetEditResponse> {
    return api.get("/api/role/create");
  },

  async getRole(): Promise<IRoleData[]> {
    return api.get("/api/role");
  },

  async postRoleGetSome(pagging: IPaggingSearch): Promise<IResPagging<IRoleData>> {
    return api.post("/api/role/getsome",{...pagging});
  },

  async getRoleById(roleid: number): Promise<IRoleGetEditResponse> {
    return api.get(`/api/role/edit/${roleid}`);
  },

  async postRole(payload: IRolePayload): Promise<IRoleData> {
    return api.post("/api/role", payload);
  },

  async deleteRole(roleid: number): Promise<IRoleData> {
    return api.delete(`/api/role/${roleid}`);
  },


  async putRole(payload: IRolePayload):Promise<IRoleData>{
    return api.put("/api/role", payload)

  }
};

export default RoleService;
