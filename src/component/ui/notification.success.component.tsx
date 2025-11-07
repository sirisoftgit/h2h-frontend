// NotificationSuccess.tsx
import { notification } from "antd";

export const openSuccessNotification = () => {
  notification.open({
    message: "บันทึกสัญญาหลักประกันเรียบร้อย",
    icon: <img src="/icons/Check.svg" alt="success" />,
  });
};
