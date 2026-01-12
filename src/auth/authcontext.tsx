import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
import { IUser, LoginResponse } from "../model/user.model";
import { IMenuCategory } from "../model/menu.model";
import { useToast } from "../component/ui/toastnotify.component";

interface IAuthContextType {
  isAuthenticated: boolean;
  accessibleCategory: number[];
  accessibleItem: number[];
  currentUserData: IUser;
  login: (userData: IUser, loginData: LoginResponse) => void;
  logout: () => void;
}

let globalLogout: () => void = () => {};

export const setGlobalLogout = (fn: () => void) => {
  globalLogout = fn;
};

const AuthContext = createContext<IAuthContextType | null>(null);

interface IAuthProviderProps {
  children: ReactNode;
}

const IDLE_LIMIT_MS = 15 * 60 * 1000; // 15 นาที
const LAST_ACTIVITY_KEY = "lastActivityAt";

export const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const storedAuth = localStorage.getItem("isAuthenticated");
    return storedAuth === "true";
  });

  const [accessibleCategory, setAccessibleCategory] = useState<number[]>(() => {
    const storedCat = localStorage.getItem("accessCategory");
    return JSON.parse(storedCat ?? "[]");
  });

  const [accessibleItem, setAccessibleItem] = useState<number[]>(() => {
    const storedItem = localStorage.getItem("accessItem");
    return JSON.parse(storedItem ?? "[]");
  });

  const [currentUserData, setCurrentUserData] = useState<IUser>(() => {
    const storedItem = localStorage.getItem("userData");
    return JSON.parse(storedItem ?? "{}");
  });

  const { success } = useToast();

  const idleTimerRef = useRef<number | null>(null);

  const clearIdleTimer = () => {
    if (idleTimerRef.current) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  };

  const doIdleLogout = useCallback(() => {
    // กัน toast เด้งซ้ำในบางเคส
    clearIdleTimer();
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userData");
    localStorage.removeItem("accessCategory");
    localStorage.removeItem("accessItem");
    localStorage.removeItem("authToken");
    setIsAuthenticated(false);
    success({ title: "หมดเวลาใช้งาน กรุณาเข้าสู่ระบบอีกครั้ง", });
  }, [success]);

  const touchActivity = useCallback(() => {
    // อัปเดต timestamp ล่าสุดไว้ใน localStorage (ช่วย sync ข้ามแท็บ)
    localStorage.setItem(LAST_ACTIVITY_KEY, String(Date.now()));

    clearIdleTimer();

    // ตั้ง timeout ใหม่
    idleTimerRef.current = window.setTimeout(() => {
      // เช็คซ้ำเพื่อกันกรณีมีแท็บอื่นเพิ่งขยับ
      const last = Number(localStorage.getItem(LAST_ACTIVITY_KEY) || "0");
      if (Date.now() - last >= IDLE_LIMIT_MS) {
        doIdleLogout();
      } else {
        // ถ้าเพิ่งมี activity จากแท็บอื่น ให้ตั้งใหม่
        touchActivity();
      }
    }, IDLE_LIMIT_MS);
  }, [doIdleLogout]);

  const login = useCallback((userData: IUser, loginData: LoginResponse) => {
    setCurrentUserData(userData);
    setIsAuthenticated(true);
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userData", JSON.stringify(userData));

    if (loginData) {
      localStorage.setItem("authToken", loginData.token);
    }

    const menuCategoryIds: number[] = [];
    const menuItemIds: number[] = [];

    const filterMenu = (menucat: IMenuCategory[]) => {
      menucat.forEach((cat) => {
        if (cat.subMenuCategorys) filterMenu(cat.subMenuCategorys);
        if (cat.menuItem) cat.menuItem.forEach((item) => menuItemIds.push(item.menuItemId));
        menuCategoryIds.push(cat.menuCategoryId);
      });
    };
    filterMenu(loginData.MenuCategorys);

    localStorage.setItem("accessCategory", JSON.stringify(menuCategoryIds));
    localStorage.setItem("accessItem", JSON.stringify(menuItemIds));
    setAccessibleCategory(menuCategoryIds);
    setAccessibleItem(menuItemIds);

    // เริ่มนับ idle ทันทีหลัง login
    localStorage.setItem(LAST_ACTIVITY_KEY, String(Date.now()));
    success({ title: "เข้าสู่ระบบสำเร็จ" });
  }, [success]);

  const logout = useCallback(() => {
    clearIdleTimer();
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userData");
    localStorage.removeItem("accessCategory");
    localStorage.removeItem("accessItem");
    localStorage.removeItem("authToken");
    setIsAuthenticated(false);
    success({ title: "ออกจากระบบสำเร็จ" });
  }, [success]);

  const forceLogoutInner = useCallback(() => {
    clearIdleTimer();
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userData");
    localStorage.removeItem("accessCategory");
    localStorage.removeItem("accessItem");
    localStorage.removeItem("authToken");
    setIsAuthenticated(false);
  }, []);

  useEffect(() => {
    localStorage.setItem("isAuthenticated", String(isAuthenticated));
    setGlobalLogout(forceLogoutInner);
  }, [isAuthenticated, forceLogoutInner]);

  // ✅ ติดตั้งตัวจับ activity เมื่อ login แล้วเท่านั้น
  useEffect(() => {
    if (!isAuthenticated) {
      clearIdleTimer();
      return;
    }

    // เริ่ม timer ครั้งแรก
    touchActivity();

    const events: (keyof WindowEventMap)[] = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];

    const onActivity = () => touchActivity();

    events.forEach((e) => window.addEventListener(e, onActivity, { passive: true }));

    // sync ข้ามแท็บ: ถ้าแท็บอื่นขยับ จะยิง storage event มาที่แท็บนี้
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === LAST_ACTIVITY_KEY) {
        touchActivity();
      }
      // ถ้าแท็บอื่น logout ไปแล้ว
      if (ev.key === "isAuthenticated" && ev.newValue !== "true") {
        clearIdleTimer();
        setIsAuthenticated(false);
      }
    };
    window.addEventListener("storage", onStorage);

    return () => {
      events.forEach((e) => window.removeEventListener(e, onActivity));
      window.removeEventListener("storage", onStorage);
      clearIdleTimer();
    };
  }, [isAuthenticated, touchActivity]);

  const value = useMemo(
    () => ({ isAuthenticated, accessibleCategory, accessibleItem, currentUserData, login, logout }),
    [isAuthenticated, accessibleCategory, accessibleItem, currentUserData, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): IAuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const getAuthToken = () => localStorage.getItem("authToken");

export const forceLogout = () => globalLogout();
