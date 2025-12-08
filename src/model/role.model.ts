import {  IMenuCategory, IMenuCategoryView, IMenuItem } from "./menu.model";

export interface IRoleData {
  roleId: number;
  roleName: string;
  description: string;
  isDelete: boolean;
  employeePosition: null;
  employeeRole: null;
  moduleAccessible: null;
  menuItem?: IMenuItem[];
}

export interface IRoleGetEditResponse {
  role: IRoleData;
  menuCategorys: IMenuCategory[]
}
export interface IRolePayload {
  menuItems: {
    isDelete: boolean;
    menuCategory: null;
    menuCategoryId: number;
    menuItemId: number;
    menuItemName: string;
    module: null;
    moduleId: number;
  }[];
  role: {
    roleId: number;
    roleName: string;
    description: string;
    isDelete: boolean;
    employeePosition: null;
    employeeRole: null;
    moduleAccessible: null;
  };
}

