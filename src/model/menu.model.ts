export interface IMenuCategory {            
  menuCategoryID: number;
  name: string;
  mainCategoryID: number;
  isDelete: boolean;
  createBy: number;
  createDate: string;
  updateBy: number;
  updateDate: string;
  parentMenuCategory: IMenuCategoryView | null;
  subMenuCategorys: IMenuCategory[] | null;
  menuItem: IMenuItem[];
}

export interface IMenuCategoryView extends IMenuCategory {
  checkOpen: boolean;
  bgColor: string;
  isChecked: boolean;
  subMenuCategorys: IMenuCategoryView[] | null;
  menuItem: IMenuItemView[];
}

export interface IMenuItem {
  menuItemID: number;
  moduleID: number;
  name: string;
  menuCategoryID: number;
  isDelete: boolean;
  createBy: number;
  createDate: string;
  updateBy: number;
  updateDate: string;
  menuCategory: null;
  module: null;
}

export interface IMenuItemView extends IMenuItem {
  isChecked: boolean;
  bgColor: string;
}
