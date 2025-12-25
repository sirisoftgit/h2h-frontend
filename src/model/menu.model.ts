export interface IMenuCategory {
  menuCategoryId: number;
  menuCategoryName: string;
  mainCategoryId: number;
  isDelete: boolean;
  isToggle: boolean;
  isHide: boolean;
  parentMenuCategory: IMenuCategoryView | null;
  subMenuCategorys: IMenuCategory[] | null;
  menuItem: IMenuItem[];
}

export interface IMenuCategoryView extends IMenuCategory {
  checkOpen: boolean;
  bgColor: string;
  toggle?: number;
  isToggle: boolean;
  isChecked: boolean;
  isHide: boolean;
  subMenuCategorys: IMenuCategoryView[] | null;
  menuItem: IMenuItemView[];
}

export interface IMenuItem {
  menuItemId: number;
  moduleId: number;
  isHide: boolean;
  isToggle: boolean;
  menuItemName: string;
  menuCategoryId: number;
  isDelete: boolean;
  menuCategory: null;
  module: IModule;
}

export interface IMenuItemView extends IMenuItem {
  isChecked: boolean;
  bgColor: string;
}

export interface IModule {
  moduleId: number;
  name: string;
  isDelete: boolean;
  menuItem: null;
  moduleAccessible: null;
}

export interface IMenuCategoryPayload {
  menuCategoryId: number;
  menuCategoryName: string;
  mainCategoryId: number;
  isDelete: boolean;
  subMenuCategorys: IMenuCategoryPayload[];
  menuItem: IMenuItemPayload[];
}

export interface IMenuItemPayload {
  menuItemId: number;
  moduleId: number;
  menuItemName: string;
  menuCategoryId: number;
  isDelete: boolean;
  menuCategory: null;
  module: null;
  isHide: boolean;
  isToggle: boolean;
}
