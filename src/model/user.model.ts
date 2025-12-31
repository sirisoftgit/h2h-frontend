import { IMenuCategory } from "./menu.model";

export interface IUser {
  employeecode: string
  role: string
  fullName: string
  position: string
  orgBranchCode: string
  branchName: string
  isRm1: boolean
  isRm2: boolean
  isMaker: boolean
  isChecker: boolean
  isSuperChecker: boolean
  isLoanOfficer: boolean
  navigatePath: string
}

export interface LoginResponse {
  MenuCategorys: IMenuCategory[]
  token: string
  role: string
  fullName: string
  position: string
  orgBranchCode: string
  branchName: string
  isRm1: boolean
  isRm2: boolean
  isMaker: boolean
  isChecker: boolean
  isSuperChecker: boolean
  isLoanOfficer: boolean
  navigatePath: string
}
