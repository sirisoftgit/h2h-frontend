import { IMenuItem } from "./menu.model";

export interface IRoleData {
  roleid: number;
  rolename: string;
  description: string;
  isdelete: boolean;
  employeePosition: null;
  employeeRole: null;
  moduleAccessible: null;
  menuItem?: IMenuItem[];
}

export interface IRolePayload {
  menuItems: {
    isdelete: boolean;
    menuCategory: null;
    menucategoryid: number;
    menuitemid: number;
    menuitemname: string;
    module: null;
    moduleid: number;
  }[];
  role: {
    roleid: number;
    rolename: string;
    description: string;
    isdelete: boolean;
    employeePosition: null;
    employeeRole: null;
    moduleAccessible: null;
  };
}
