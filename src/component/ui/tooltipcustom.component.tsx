import React, { useState } from "react";
import ReactDOM from "react-dom";


interface ITooltipBAACProps {
  title: string;
  children: React.ReactNode;
  position?: "top" | "bottom";
  active?: boolean
}

const TooltipCustom: React.FC<ITooltipBAACProps> = ({
  title,
  children,
  position = "top",
  active = true
}) => {
  const [visible, setVisible] = useState(false);

  const [pos, setPos] = useState({ top: 0, left: 0 });

  const calcPos = (e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setPos({
      top: position === "top" ? rect.top - 30 : rect.bottom + 8,
      left: rect.left + rect.width / 2,
    });
  };

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={(e) => { calcPos(e); setVisible(true); }}
      onMouseLeave={() => setVisible(false)}
    >
      {children}

      {active && visible &&
        ReactDOM.createPortal(
          <div
            className="fixed z-[9999] px-3 py-1.5 text-sm text-gray-800 bg-white shadow-lg rounded-lg whitespace-nowrap pointer-events-none"
            style={{ top: pos.top, left: pos.left, transform: "translateX(-50%)" }}
          >
            {title}
          </div>, document.body
      )}
    </div>
  );
};

export default TooltipCustom;

