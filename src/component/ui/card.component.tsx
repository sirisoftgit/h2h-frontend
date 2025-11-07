import React, { useState } from "react";
import { Card, ConfigProvider } from "antd";

interface CardcompoProps {
  title?: string;
  value?: number | string;
  icon?: string | React.ReactNode;
  iconPath?: string;
  bgColor?: string;
  activeBorderColor?: string;
  onChange?: () => void;
}

const CardComponent: React.FC<CardcompoProps> = ({
  title = "Title",
  value = 0,
  icon,
  iconPath,
  bgColor = "#ffffff",
  activeBorderColor = "#4A9B4C",
  onChange,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const formattedValue =
    typeof value === "number" ? value.toLocaleString("th-TH") : value;

  return (
    <div
      className="w-full rounded-[12px] overflow-hidden cursor-pointer"
      onClick={() => {
        setIsFocused(!isFocused);
        if (onChange) onChange();
      }}
    >
      <ConfigProvider
        theme={{
          components: {
            Card: {
              bodyPadding: 10,
            },
          },
        }}
      >
        <Card
          className="!h-full !w-full !rounded-[12px] flex flex-col justify-center shadow-md border-none"
          style={{
            backgroundColor: bgColor,
            border: isFocused
              ? `5px solid ${activeBorderColor}`
              : " 6px solid rgba(229, 229, 229, 0)",
          }}
        >
          <div className="flex items-end w-full justify-between px-2">
            <div className="flex flex-col items-start space-y-5">
              <p className="text-sm opacity-90">{title}</p>
              <h2 className="text-3xl font-bold">{formattedValue}</h2>
            </div>

            <div className="absolute top-6 right-2 flex justify-end items-start p-2">
              {iconPath ? (
                <img src={iconPath} alt="icon" className="w-10 h-10" />
              ) : (
                icon
              )}
            </div>
          </div>
        </Card>
      </ConfigProvider>
    </div>
  );
};

export default CardComponent;

// card ทำเป็น tools แทนตอนกดเลือก focus
