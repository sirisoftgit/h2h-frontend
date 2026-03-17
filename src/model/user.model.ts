import { IMenuCategory } from "./menu.model";

export interface IUser {
  employeeId: number
  employeecode: string
  role: string
  fullName: string
  position: string
  org48BranchCode: string
  branchName: string
  isRm1: boolean
  isRm2: boolean
  isMaker: boolean
  isChecker: boolean
  isSuperChecker: boolean
  isLoanOfficer: boolean
  navigatePath: string
  regionName: string
  provinceName: string
  baacProvinceId: number
  baacRegionId: number
}

export interface LoginResponse {
  MenuCategorys: IMenuCategory[]
  token: string
  employeeId: number
  role: string
  fullName: string
  position: string
  org48BranchCode: string
  branchName: string
  isRm1: boolean
  isRm2: boolean
  isMaker: boolean
  isChecker: boolean
  isSuperChecker: boolean
  isLoanOfficer: boolean
  navigatePath: string
  regionName: string
  provinceName: string
  baacProvinceId: number
  baacRegionId: number
}
