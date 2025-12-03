import React, { useState } from "react";


interface ITooltipBAACProps {
  title: string;
  children: React.ReactNode;
  position?: "top" | "bottom";
  active?:boolean
}

const TooltipCustom: React.FC<ITooltipBAACProps> = ({
  title,
  children,
  position = "top",
  active = true
}) => {
  const [visible, setVisible] = useState(false);

  const positionClass =
    position === "top"
      ? "bottom-full mb-3 left-1/2 -translate-x-1/2"
      : "top-full mt-3 left-1/2 -translate-x-1/2";

  const arrowClass =
    position === "top"
      ? "after:top-full after:left-1/2 after:-translate-x-1/2 after:border-t-white after:border-t-[6px] after:border-x-transparent after:border-x-[6px]"
      : "after:bottom-full after:left-1/2 after:-translate-x-1/2 after:border-b-white after:border-b-[6px] after:border-x-transparent after:border-x-[6px]";

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}

      {active && visible && (
        <div
          className={`absolute z-50 px-3 py-1.5 text-sm text-gray-800 bg-white rounded-lg shadow-lg whitespace-nowrap pointer-events-none ${positionClass}
          after:content-[''] after:absolute ${arrowClass}`}
        >
          {title}
        </div>
      )}
    </div>
  );
};

export default TooltipCustom;

