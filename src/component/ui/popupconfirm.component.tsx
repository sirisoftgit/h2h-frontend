import React, { useState } from "react";
import { Button, ConfigProvider, Modal, notification } from "antd";

interface IPopupConfirmProps {
  header?: string;
  body?: string;
  toast?: string;
}
const PopupConfirm: React.FC<IPopupConfirmProps> = ({header="หัวเรื่อง",body="เนื้อหา",toast="suscess"}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ใช้ useNotification เพื่อให้ context ถูกต้อง
  const [api, contextHolder] = notification.useNotification();

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
    // เรียก notification ผ่าน api
    api.open({
      message: toast,
      icon: <img src="/icons/Check.svg" alt="success" />,
    });
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#009640",
        },
      }}
    >
      {contextHolder} {/* ต้องใส่ตรงนี้ */}
      <Button type="primary" onClick={showModal}>
        บันทึก
      </Button>
      <Modal
        title={header}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="ยืนยัน"
        cancelText="ยกเลิก"
      >
        <p className="text-gray-500 mb-20 mt-5">
          {body}
        </p>
      </Modal>
    </ConfigProvider>
  );
};

export default PopupConfirm;
