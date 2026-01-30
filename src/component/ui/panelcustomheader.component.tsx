import React, { createContext, useContext, useState } from "react";
import { DownOutlined } from "@ant-design/icons";

interface IPanelProps {
  header: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  render?: () => React.ReactNode;
}

export const PanelVisibilityContext = createContext<boolean | undefined>(undefined);

export const usePanelVisibility = () => useContext(PanelVisibilityContext);

const PanelCustomHeader: React.FC<IPanelProps> = ({ header, children, defaultOpen = false, render = () => { return <></> } }) => {
  const [open, setOpen] = useState(defaultOpen);

  const toggleOpen = () => {
    setOpen((prev) => !prev);
  };

  return (
    <div className="bg-white border rounded-[12px] overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center justify-between select-none h-[94px] pr-[20px]"

      >
        <div
          role="button"
          tabIndex={0}
          className="w-full h-full flex items-center gap-2 pl-[20px] cursor-pointer"
          onClick={toggleOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault(); // กัน Space scroll
              toggleOpen();
            }
          }}>
          <DownOutlined
            className={`transition-transform duration-300 ${open ? "rotate-0" : "-rotate-90"
              } text-[13px] text-black `}
          />
          <h3><b>{header}</b></h3>
        </div>
        <div>
          {
            render()
          }
        </div>
      </div>

      {/* Content */}
      <div className={`pl-4 pr-4 pb-4 overflow-hidden min-w-0 ${open ? "" : "hidden"}`}>
        <PanelVisibilityContext.Provider value={open !== undefined ? open : undefined}>
          {children}
        </PanelVisibilityContext.Provider>
      </div>
    </div>
  );
};

export default PanelCustomHeader;
