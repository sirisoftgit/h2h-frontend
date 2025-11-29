import { IMenuCategory } from "./menu.model";

export interface IUser {
  employeecode: string
  role: string
  fullName: string
  position: string
}

export interface LoginResponse {
  MenuCategorys: IMenuCategory[]
  token: string
  role: string
  fullName: string
  position: string
}
