import React from "react";
import { Modal, Spin } from "antd";
import { LoadingOutlined } from '@ant-design/icons';

interface ILoadingPopupProps {
  open: boolean;
  text?: string;
}

const LoadingPopup: React.FC<ILoadingPopupProps> = ({ open, text = "กำลังโหลด..." }) => {
  return (
    <Modal
      open={open}
      footer={null}
      closable={false}
      centered
      maskClosable={false}
      // maskStyle={{ backdropFilter: "blur(4px)" }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
       <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
        <p style={{ margin: 0 }}>{text}</p>
      </div>
    </Modal>
  );
};

export default LoadingPopup;
