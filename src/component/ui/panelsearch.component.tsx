import { ReactNode, useState } from "react";
import { MinusOutlined, PlusOutlined } from "@ant-design/icons";

interface PanelSearchProps {
    children?: ReactNode;
    labels?: string[];
    collapsible?: boolean;
    header?: string;
}

const PanelSearch: React.FC<PanelSearchProps> = ({
    children,
    labels = [],
    collapsible = true,
    header = "ค้นหา",
}) => {
    const [open, setOpen] = useState(true);

    const toggleOpen = () => {
        setOpen((prev) => !prev);
    };

    return (
        <div className={`bg-white border rounded-[12px] overflow-hidden`}>
            <div
                role="button"
                tabIndex={0}
                className="flex items-center justify-between cursor-pointer h-[72px] px-[20px]"
                onClick={toggleOpen}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleOpen();
                    }
                }}
            >
                <div className="flex items-center">
                    <h5 className="text-[16px] text-[#222222] font-bold">{header}</h5>
                </div>

                {collapsible && (
                    <span className="flex items-center justify-center" aria-hidden="true">
                        {open ? (
                            <MinusOutlined size={14} color="#222222" />
                        ) : (
                            <PlusOutlined size={14} color="#222222" />
                        )}
                    </span>
                )}
            </div>

            <div className={`${open ? "block w-full pl-[20px] pr-[20px] pb-4 overflow-hidden" : "hidden"}`}>
                {children}
            </div>
        </div>
    )
}

export default PanelSearch;