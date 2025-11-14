import { IMenuCategory, IMenuCategoryView } from "./menu.model";

export interface IRoleData {
  roleid: number;
  rolename: string;
  description: string;
  isdelete: boolean;
  createby: number;
  createdate: string;
  updateby: number;
  updatedate: string;
  employeePosition: null;
  employeeRole: null;
  moduleAccessible: null;
}

export interface IRolePayload {
  roleid: number;
  rolename: string;
  description: string;
  menuCategories: IMenuCategoryView[];
}
