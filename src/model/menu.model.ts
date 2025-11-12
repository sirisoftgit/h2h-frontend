export interface MenuCategory {
  menuCategoryID: number;
  name: string;
  mainCategoryID: number;
  isDelete: boolean;
  createBy: number;
  createDate: string;
  updateBy: number;
  updateDate: string;
  parentMenuCategory: MenuCategoryView | null;
  subMenuCategorys: MenuCategory[] | null;
  menuItem: MenuItem[];
}

export interface MenuCategoryView extends MenuCategory {
  checkOpen: boolean;
  bgColor: string;
  isChecked: boolean;
  subMenuCategorys: MenuCategoryView[] | null;
  menuItem: MenuItemView[];
}

export interface MenuItem {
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

export interface MenuItemView extends MenuItem {
  isChecked: boolean;
  bgColor: string;
}
