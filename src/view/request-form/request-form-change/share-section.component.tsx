import React, { createContext, useContext, useState } from "react";
import { DownOutlined } from "@ant-design/icons";
import { Button } from "../../../component/ui/button.component";
import TooltipCustom from "../../../component/ui/tooltipcustom.component";

interface IPanelProps {
    header: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
    onDelete?: () => void;
    showDelete?: boolean;
}

export const PanelVisibilityContext = createContext<boolean | undefined>(undefined);

export const usePanelVisibility = () => useContext(PanelVisibilityContext);

const ShareSection: React.FC<IPanelProps> = ({ header, children, defaultOpen = false, onDelete = () => { }, showDelete = true, }) => {
    const [open, setOpen] = useState(defaultOpen);

    const toggleOpen = () => {
        setOpen((prev) => !prev);
    };

    return (
        <div className="bg-white overflow-hidden pb-[1.5rem]">
            {/* Header */}
            <div
                className="flex items-center justify-between select-none px-[20px]"
            >
                <button
                    type="button"
                    className="w-full flex items-center gap-2"
                    onClick={toggleOpen}
                >
                    <DownOutlined
                        className={`transition-transform duration-300 ${open ? "rotate-0" : "-rotate-90"
                            } text-[13px] text-black `}
                    />
                    <h3 className="font-bold">{header}</h3>
                </button>
                {showDelete && (
                    <TooltipCustom title="ลบข้อมูล">
                        <Button
                            iconSrc="/icons/delete.svg"
                            outline
                            bgColor="RED.500"
                            className="!w-[42px] !h-[32px]"
                            onClick={onDelete}
                        />
                    </TooltipCustom>
                )}
            </div>

            {/* Content */}
            <div className={`pl-4 pr-4 pb-4 overflow-hidden min-w-0 ${open ? "" : "hidden"}`}>
                <PanelVisibilityContext.Provider value={open !== undefined ? open : undefined}>
                    {children}
                </PanelVisibilityContext.Provider>
            </div>
        </div >
    );
};

export default ShareSection;
