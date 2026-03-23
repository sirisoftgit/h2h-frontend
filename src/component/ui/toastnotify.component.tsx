import { notification } from "antd";
import React from "react";
import { createContext, ReactNode, useCallback, useContext, useMemo } from "react";
import { CheckCircleFilled,CloseCircleFilled,WarningFilled } from '@ant-design/icons';

interface IToastNotifyContextType {
    success: (config: { title?: string, message?: string }) => void;
    error: (config: { title?: string, message?: string }) => void;
    warning: (config: { title?: string, message?: string }) => void;
    info: (config: { title?: string, message?: string }) => void;
}

const ToastNotifyContext = createContext<IToastNotifyContextType | null>(null);

interface IToastNotifyContextProps {
    children: ReactNode;
}

export const ToastProvider: React.FC<IToastNotifyContextProps> = ({ children }) => {
    const [api, contextHolder] = notification.useNotification();

    const sharedStyle:React.CSSProperties={
        
    }

    const success = useCallback((config: { title?: string, message?: string }) => {
        api.success({
            message: config.title,
            description:config.message,
            icon: <CheckCircleFilled style={{ color: '#00A371' }} />,
            style:{
                ...sharedStyle,
                background:"#ECFEF9"
            }
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); 

    const error = useCallback((config: { title?: string, message?: string }) => {
        api.error({
            message: config.title,
            description:config.message,
            icon: <CloseCircleFilled style={{ color: '#E41D3D' }} />,
            style:{
                ...sharedStyle,
                background:"#FCE8EB"
            }
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const warning = useCallback((config: { title?: string, message?: string }) => {
        api.warning({
            message: config.title,
            description:config.message,
            icon: <WarningFilled style={{ color: '#F59E0B' }} />,
            style:{
                ...sharedStyle,
                background:"#FEF5E8"
            }
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const info = useCallback((config: { title?: string, message?: string }) => {
        api.info({
            message: config.title,
            description:config.message,
            style:{
                ...sharedStyle
            }
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const value = useMemo(
        () => ({ success, error, warning, info }),
        [success, error, warning, info]
    );

    return (
        <ToastNotifyContext.Provider value={value}>
            {children}
            {contextHolder}
        </ToastNotifyContext.Provider>
    );
};

export const useToast = (): IToastNotifyContextType => {
    const context = useContext(ToastNotifyContext);
    if (!context) {
        throw new Error("useToast must be used within an ToastProvider");
    }
    return context;
};