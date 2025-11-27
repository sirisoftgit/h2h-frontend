import { IMenuCategory } from "./menu.model";

export interface IUser {
  employeecode: string;
}

export interface LoginResponse {
    MenuCategorys: IMenuCategory[],
    Token: string
}
