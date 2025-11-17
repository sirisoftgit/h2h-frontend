import {
  IMenuCategory,
  IMenuCategoryView,
  IMenuItemPayload,
} from "./menu.model";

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
  menuItems: {
    createby: number;
    createdate: string;
    isdelete: boolean;
    menuCategory: null;
    menucategoryid: number;
    menuitemid: number;
    menuitemname: string;
    module: null;
    moduleid: number;
    updateby: number;
    updatedate: string;
  }[];
  role: IRoleData;
}
