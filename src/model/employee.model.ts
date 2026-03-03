import { IRoleData } from "./role.model";

export interface IEmployee {
  employeeId: number;
  employeeCode: string;
  employeeRoleId: number;
  isDelete: boolean;
  role: IRoleData;
  roleId: number;
  createBy: number;
  createDate: string;
  updateBy: number;
  updateDate: string;
}

export interface IEmployeePosition {
  employee: {
    branchCode: string;
    branchName: string;
    email: string;
    employeeCode: string;
    employeeId: number;
    employeePosition: {
      employee: string[];
      employeePositionId: number;
      isDelete: boolean;
      name: string;
      role: string;
      roleId: number;
    };
    employeePositionId: number;
    firstnameTh: string;
    fullnameEn: string;
    isDelete: boolean;
    jobCode: string;
    jobName: string;
    lastnameTh: string;
    org48BranchCode: string;
    org48ProvinceOfficeCode: string;
    org48RegionCode: string;
    phoneNumber: string;
    prefixTh: string;
    provinceOfficeCode: string;
    provinceOfficeName: string;
    regionCode: string;
    regionName: string;
    wan: string;
  }[];
  employeePositionId: number;
  isDelete: boolean;
  name: string;
  role: IRoleData;
  roleId: number;
}

export interface IEmployeePositionSearch {
  data: [];
  total: number;
  page: number;
  size: number;
  total_pages: number;
}

export interface IEmployeePayload {
  employeeCode: string;
  roleId: number;
  employeeRoleId: number;
}

export interface IEmployeePositionPayload {
  employeePositionId: number;
  roleId: number;
}
