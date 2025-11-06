import React, { useState } from "react";
import { Card } from "antd";

interface CardcompoProps {
  title?: string;
  value?: number | string;
  icon?: string | React.ReactNode;
  bgColor?: string;
  textColor?: string;
  focusColor?: string;
  focusTextColor?: string;
}

const Cardcompo: React.FC<CardcompoProps> = ({
  title = "Title",
  value = 0,
  icon,
  bgColor = "#ffffff",
  textColor = "#000000",
  focusColor = "#2563eb",
  focusTextColor = "#ffffff",
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const formattedValue =
    typeof value === "number" ? value.toLocaleString("th-TH") : value;

  const currentTextColor = isFocused ? focusTextColor : textColor;
  return (
    <div
      className="w-[260px] h-[110px] rounded-[12px] overflow-hidden cursor-pointer transition-all duration-200"
      onClick={() => setIsFocused(!isFocused)}
    >
      <Card
        className="!h-full !w-full !rounded-[12px] flex flex-col justify-center shadow-md border-none transition-all duration-300"
        style={{
          backgroundColor: isFocused ? focusColor : bgColor,
          color: currentTextColor,
          transform: isFocused ? "scale(1.02)" : "scale(1)",
        }}
      >
        <div className="flex justify-between items-end w-full">
          <div className="flex flex-col items-start gap-3">
            <p className="text-sm opacity-90" style={{ color: currentTextColor }}>
              {title}
            </p>
            <h2 className="text-3xl font-bold" style={{ color: currentTextColor }}>
              {formattedValue}
            </h2>
          </div>

          {typeof icon === "string" ? (
            <img src={icon} alt="icon" className="w-10 h-10 opacity-90" />
          ) : (
            icon && <div className="text-4xl opacity-90">{icon}</div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Cardcompo;


// card ทำเป็น tools แทนตอนกดเลือก focus 