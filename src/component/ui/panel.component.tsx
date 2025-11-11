import React, { cloneElement, ReactElement, useState } from "react";
import { DownOutlined } from "@ant-design/icons";
import { ConfigProvider } from "antd";
import { COLORS } from "../../const/color.const";
import Checkbox from "./checkboxGroup.component";

interface PanelProps {
  text: string;
  content?: React.ReactNode;
  level?: 1 | 2 | 3;
  bgColor?: string;
  borderColor?: string;
  focusColor?: string;
  contentBgColor?: string;
  contentTextColor?: string;
  defaultOpen?: boolean;
}

const Panel: React.FC<PanelProps> = ({
  text,
  content,
  level = 1,
  bgColor = "white",
  borderColor = "black.300",
  focusColor = "black.500",
  contentBgColor = "white",
  contentTextColor = "black.500",
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const [checkedAll, setCheckedAll] = useState(false);

  const resolveColor = (color: string): string => {
    if (!color) return color;
    if (color.startsWith("#")) return color;
    const [base, shade] = color.split(".");
    const group = COLORS[base as keyof typeof COLORS];
    if (!group) return color;
    if (
      shade &&
      typeof group === "object" &&
      group[shade as keyof typeof group]
    ) {
      return group[shade as keyof typeof group];
    }
    if (base === "special" && shade && (group as any)[shade]) {
      return (group as any)[shade];
    }
    return color;
  };

  const bgResolved = resolveColor(bgColor);
  const borderResolved = resolveColor(borderColor);
  const focusResolved = resolveColor(focusColor);
  const contentBgResolved = resolveColor(contentBgColor);
  const contentTextResolved = resolveColor(contentTextColor);

  const isLevel3 = level === 3;

  // clone content
  const renderContent = (children?: React.ReactNode): React.ReactNode => {
    if (!children)
      return <h3 className="text-base font-medium">ยังไม่มีฟอร์ม</h3>;

    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) return child;
      

      const childElement = child as ReactElement<any>;

      // ถ้าเป็น Checkbox ให้ clone พร้อมส่งค่า checked
      if (childElement.type === Checkbox) {
        
        return cloneElement(childElement, {
          checked: checkedAll,
        });
      }

      // ถ้า child มี children ให้เรียก recursive
      if (childElement.props.children) {
        return cloneElement(childElement, {
          children: renderContent(childElement.props.children),
        });
      }

      return child;
    });
  };

  return (
    <div
      className="shadow-sm transition-all w-full rounded-lg"
      style={{
        backgroundColor: bgResolved,
      }}
    >
      {/* ส่วนหัว Panel */}
      <div
        className={`flex items-center justify-between cursor-pointer select-none px-4 py-3 relative`}
        onClick={() => !isLevel3 && setOpen(!open)}
        style={{
          color: focusResolved,
          fontWeight: 500,
        }}
      >
        {/* ฝั่งซ้าย */}
        <div className="flex items-center gap-2">
          {!isLevel3 && (
            <DownOutlined
              className={`transition-transform ${
                open ? "rotate-0" : "-rotate-90"
              } text-[13px] text-black`}
            />
          )}
          {text}
        </div>

        <div
          className="flex justify-center items-center absolute left-2/3 top-2/3 transform -translate-x-2/3 -translate-y-2/3"
          onClick={(e) => e.stopPropagation()}
        >
          <Checkbox
            bgColor="#1659A2"
            checked={checkedAll}
            onChange={(v) => setCheckedAll(v)}
          />
        </div>
      </div>

      {/* เนื้อหา Panel */}
      {!isLevel3 && (
        <div
          className={`transition-all duration-500 overflow-hidden ${
            open ? "max-h-[1000px] opacity-100 mt-2" : "max-h-0 opacity-0"
          }`}
          style={{ backgroundColor: contentBgResolved }}
        >
          <div className="">
            <ConfigProvider
              theme={{
                components: {
                  Form: {
                    labelColor: contentTextResolved,
                    labelFontSize: 14,
                  },
                  Input: {
                    colorText: "#1f2937",
                    colorBorder: "#d1d5db",
                  },
                  Select: {
                    colorText: "#1f2937",
                  },
                },
              }}
            >
              <div style={{ color: contentTextResolved }}>
                {renderContent(content)}
              </div>
            </ConfigProvider>
          </div>
        </div>
      )}
    </div>
  );
};

export default Panel;
