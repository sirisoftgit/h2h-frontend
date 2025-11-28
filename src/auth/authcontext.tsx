import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import { IUser, LoginResponse } from "../model/user.model";
import { IMenuCategory } from "../model/menu.model";
import { useToast } from "../component/ui/toastnotify.component";

interface IAuthContextType {
  isAuthenticated: boolean;
  accessibleCategory:number[];
  accessibleItem:number[];
  login: (userData: IUser, loginData: LoginResponse) => void;
  logout: () => void;
  getCurrentUser: () => IUser | null;
}

const AuthContext = createContext<IAuthContextType | null>(null);

interface IAuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const storedAuth = localStorage.getItem("isAuthenticated");
    return storedAuth === "true";
  });

  const [accessibleCategory, setAccessibleCategory] = useState<number[]>(() => {
    const storedCat = localStorage.getItem("accessCategory");
    return JSON.parse(storedCat??"[]");
  });

  const [accessibleItem, setAccessibleItem] = useState<number[]>(() => {
    const storedItem = localStorage.getItem("accessItem");
    return JSON.parse(storedItem??"[]");
  });

  useEffect(() => {
    localStorage.setItem("isAuthenticated", String(isAuthenticated));
  }, [isAuthenticated]);

  const { success} = useToast();

  const login = useCallback((userData: IUser, loginData: LoginResponse) => {
    setIsAuthenticated(true);
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userData", JSON.stringify(userData));

    if (loginData) {
      localStorage.setItem("authToken", loginData.Token);
    }

    const menuCategoryIds:number[] = []
    const menuItemIds:number[] = []

    const filterMenu = (menucat:IMenuCategory[])=>{
      menucat.forEach(cat=>{
        if(cat.subMenuCategorys){
          filterMenu(cat.subMenuCategorys)
        }
        if(cat.menuItem){
          cat.menuItem.forEach(item=>{
            menuItemIds.push(item.menuItemId)
          })
        }
        menuCategoryIds.push(cat.menuCategoryId)
      })
    }
    filterMenu(loginData.MenuCategorys)

    console.log(menuCategoryIds)
    console.log(menuItemIds)
    localStorage.setItem("accessCategory", JSON.stringify(menuCategoryIds));
    localStorage.setItem("accessItem", JSON.stringify(menuItemIds));
    setAccessibleCategory(menuCategoryIds)
    setAccessibleItem(menuItemIds)
    success({title:"เข้าสู่ระบบสำเร็จ"})
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userData");
    localStorage.removeItem("accessCategory");
    localStorage.removeItem("accessItem");
    localStorage.removeItem("authToken");
    setIsAuthenticated(false);
    success({title:"ออกจากระบบสำเร็จ"})
  }, []);

  const getCurrentUser = useCallback(() => {
    const data = localStorage.getItem("userData");
    return data ? JSON.parse(data) : null;
  }, []);

  const value = useMemo(
    () => ({ isAuthenticated,accessibleCategory,accessibleItem, login, logout, getCurrentUser }),
    [isAuthenticated,accessibleCategory,accessibleItem, login, logout, getCurrentUser] // now safe
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): IAuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const getAuthToken = () => {
  return localStorage.getItem("authToken");
};
