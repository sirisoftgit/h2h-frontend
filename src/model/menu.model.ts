export interface MenuCategory{
    id: number;
    name?: string;
    mainCategoryId?: number;
    isDelete?: boolean;
    isChecked?: boolean; 
    menuCategories: MenuCategory[] 
    menuItems?: MenuItem[]
    bgColor?: string;
}

export interface MenuItem{
    id?: number;
    moduleId?: number;
    name?: string;
    menuCategoryId?: number;
    isDelete?: boolean;
    isChecked?: boolean; 
    bgColor?: string;
}