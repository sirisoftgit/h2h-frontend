import React from "react";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

interface ILoadingPopupProps {
  open: boolean;
  text?: string;
}

const LoadingPopup: React.FC<ILoadingPopupProps> = ({ open, text = "กำลังโหลด..." }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/30 z-[9999]">
      <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-lg">
        <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
        <p className="m-0">{text}</p>
      </div>
    </div>
  );
};

export default LoadingPopup;
