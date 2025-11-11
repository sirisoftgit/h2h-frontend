export interface MenuCategory{
    id: number;
    name?: string;
    mainCategoryId?: number;
    isDelete?: boolean;
    isChecked?: boolean; 
    menuCategories: MenuCategory[] 
    menuItems?: MenuItem[]
}

export interface MenuItem{
    id?: number;
    moduleId?: number;
    name?: string;
    menuCategoryId?: number;
    isDelete?: boolean;
    isChecked?: boolean; 
}