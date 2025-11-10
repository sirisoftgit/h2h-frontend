import React from "react";
import { COLORS } from "../../const/color.const";

type ButtonProps = {
  text?: string;
  bgColor?: string; // เช่น "green.700" หรือ "special.EMERALD_GREEN" หรือ "#HEX"
  textColor?: string; // เช่น "white" หรือ "special.Cream"
  borderColor?: string;
  outline?: boolean;
  iconSrc?: string;
  iconPosition?: "left" | "right";
  iconSize?: number;
  onClick?: () => void;
  children?: React.ReactNode;
};

//  ฟังก์ชันดึงสีจาก COLORS
const getColor = (path?: string): string | undefined => {
  if (!path) return undefined;
  if (path.startsWith("#")) return path;

  const parts = path.split(".");
  if (parts[0] === "special") {
    const key = parts[1] as keyof (typeof COLORS)["special"];
    return COLORS.special[key];
  }
  const group = COLORS[parts[0] as keyof typeof COLORS];
  if (group && parts[1]) {
    return (group as any)[parseInt(parts[1])];
  }
  return undefined;
};

const Button: React.FC<ButtonProps> = ({
  text,
  bgColor = "",
  textColor = "white",
  borderColor = "black",
  outline = false,
  iconSrc,
  iconPosition = "left",
  iconSize = 18,
  onClick,
}) => {
  const background = getColor(bgColor) || bgColor;
  const color = getColor(textColor) || textColor;
   const border = getColor(borderColor) || borderColor || background;

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 px-10 py-2 rounded-lg font-semibold shadow-md transition-all duration-300 
        ${outline ? "bg-transparent border-2" : "border-none"}
        hover:scale-[1.03] active:scale-[0.97] active::opacity-80`}
      style={{
        backgroundColor: outline ? "transparent" : background,
        borderColor: border,
        color: outline ? border : color,
      }}
    >
      {iconSrc && iconPosition === "left" && (
        <img
          src={iconSrc}
          alt=""
          width={iconSize}
          height={iconSize}
          className={text ? "mr-1" : ""}
        />
      )}
      {text}
      {iconSrc && iconPosition === "right" && (
        <img
          src={iconSrc}
          alt=""
          width={iconSize}
          height={iconSize}
          className={text ? "ml-1" : ""}
        />
      )}
    </button>
  );
};

//
//  ปุ่มไอคอน (IconButton)
//
type IconButtonProps = {
  iconName?: string;
  onClick?: () => void;
  children?: React.ReactNode;
  iconSize?: number;
};

const getIconPath = (name: string) => `/icons/${name}.svg`;

export const IconButton: React.FC<IconButtonProps> = ({
  iconName,
  onClick,
  children,
  iconSize = 18,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center rounded-full bg-[#2e2e2e] text-white hover:scale-110 transition-transform duration-300 p-2"
    >
      {iconName && (
        <img
          src={getIconPath(iconName)}
          alt={iconName}
          style={{
            width: iconSize,
            height: iconSize,
            marginRight: children ? 6 : 0,
          }}
        />
      )}
      {children && (
        <span className="text-[14px] font-semibold">{children}</span>
      )}
    </button>
  );
};

export default Button;
