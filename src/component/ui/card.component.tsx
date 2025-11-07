import React, { useState } from "react";
import { Card } from "antd";

interface CardcompoProps {
  title?: string;
  value?: number | string;
  icon?: string | React.ReactNode;
  iconPath?: string;
  bgColor?: string;
  activeBorderColor?: string;
}

const CardComponent: React.FC<CardcompoProps> = ({
  title = "Title",
  value = 0,
  icon,
  iconPath,
  bgColor = "#ffffff",
  activeBorderColor = "#4A9B4C",
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const formattedValue =
    typeof value === "number" ? value.toLocaleString("th-TH") : value;

  return (
    <div
      className="w-[260px] h-[110px] rounded-[12px] overflow-hidden cursor-pointer"
      onClick={() => setIsFocused(!isFocused)}
    >
      <Card
        className="!h-full !w-full !rounded-[12px] flex flex-col justify-center shadow-md border-none"
        style={{
          backgroundColor: bgColor,
          border: isFocused ? `6px solid ${activeBorderColor}` : " 5px solid rgba(229, 229, 229, 0)",
        }}
      >
        <div className="flex justify-between items-end w-full">
          <div className="flex flex-col items-start gap-3">
            <p
              className="text-sm opacity-90"
            >
              {title}
            </p>
            <h2
              className="text-3xl font-bold"
            >
              {formattedValue}
            </h2>
          </div>

          {iconPath ? (
            <img src={iconPath} alt="icon" className="w-10 h-10" />
          ) : (
            icon
          )}
        </div>
      </Card>
    </div>
  );
};

export default CardComponent;

// card ทำเป็น tools แทนตอนกดเลือก focus
