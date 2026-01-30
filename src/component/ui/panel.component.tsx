import React, { createContext, useContext, useState } from "react";
import { DownOutlined } from "@ant-design/icons";

interface IPanelProps {
  header: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const PanelVisibilityContext = createContext<boolean | undefined>(undefined);

export const usePanelVisibility = () => useContext(PanelVisibilityContext);

const Panel: React.FC<IPanelProps> = ({ header, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);

  const toggleOpen = () => {
    setOpen((prev) => !prev);
  };

  return (
    <div className="bg-white border rounded-[12px] overflow-hidden">
      {/* Header */}
      <button
        type="button"
        className="flex items-center justify-between h-[94px] w-full select-none"
        onClick={toggleOpen}
      >
        <div className="flex items-center gap-2 ml-[20px]">
          <DownOutlined
            className={`transition-transform duration-300 ${open ? "rotate-0" : "-rotate-90"
              } text-[13px] text-black `}
          />
          <h3><b>{header}</b></h3>
        </div>
      </button>

      {/* Content */}
      <div className={`pl-4 pr-4 pb-4 overflow-hidden min-w-0 ${open ? "" : "hidden"}`}>
        <PanelVisibilityContext.Provider value={open !== undefined ? open : undefined}>
          {children}
        </PanelVisibilityContext.Provider>
      </div>
    </div >
  );
};

export default Panel;
