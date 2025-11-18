export interface IMenuCategory {
  menucategoryid: number;
  menucategoryname: string;
  maincategoryid: number;
  isdelete: boolean;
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
  menuitemid: number;
  moduleid: number;
  menuitemname: string;
  menucategoryid: number;
  isdelete: boolean;
  menuCategory: null;
  module: IModule;
}

export interface IMenuItemView extends IMenuItem {
  isChecked: boolean;
  bgColor: string;
}

export interface IModule {
  moduleid: number;
  name: string;
  isdelete: boolean;
  menuItem: null;
  moduleAccessible: null;
}

export interface IMenuCategoryPayload {
  menucategoryid: number;
  menucategoryname: string;
  maincategoryid: number;
  isdelete: boolean;
  subMenuCategorys: IMenuCategoryPayload[];
  menuItem: IMenuItemPayload[];
}

export interface IMenuItemPayload {
  menuitemid: number;
  moduleid: number;
  menuitemname: string;
  menucategoryid: number;
  isdelete: boolean;
  menuCategory: null;
  module: null;
}
