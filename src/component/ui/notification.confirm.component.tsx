import React, { useState } from "react";
import { Button, ConfigProvider, Modal, notification } from "antd";

const NotificationConfirm: React.FC = () => {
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
      message: "บันทึกสัญญาหลักประกันเรียบร้อย",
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
        title="ยืนยันการบันทึกแนบไฟล์สัญญาหลักประกัน"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="ยืนยัน"
        cancelText="ยกเลิก"
      >
        <p className="text-gray-500 mb-20 mt-5">
          ต้องการบันทึกแนบไฟล์สัญญาหลักประกันใช่หรือไม่
        </p>
      </Modal>
    </ConfigProvider>
  );
};

export default NotificationConfirm;
