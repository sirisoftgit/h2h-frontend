import React, { useState } from "react";
import { DownOutlined } from "@ant-design/icons";

const DropdownInline: React.FC = () => {
  const [activeKeys, setActiveKeys] = useState<string[]>([]);

  const handleToggle = (key: string) => {
    setActiveKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const panels = [
    {
      key: "1",
      title: "รายละเอียดข้อมูลหลักประกันทางธุรกิจ",
      content: <div className="p-2 text-gray-500">ยังไม่มีฟอร์ม</div>,
    },
    {
      key: "2",
      title: "ข้อมูลผู้ให้หลักประกัน/ลูกหนี้",
      content: <div className="p-2 text-gray-500">ยังไม่มีฟอร์ม</div>,
    },
    {
      key: "3",
      title: "ข้อมูลสัญญาเงินกู้",
      content: <div className="p-2 text-gray-500">ยังไม่มีฟอร์ม</div>,
    },
    {
      key: "4",
      title: "รายละเอียดหลักประกัน",
      content: <div className="p-2 text-gray-500">ยังไม่มีฟอร์ม</div>,

    },
    {
      key: "5",
      title: "จำนวนเงินที่ใช้เป็นหลักประกัน",
      content: <div className="p-2 text-gray-500">ยังไม่มีฟอร์ม</div>,
    },
    {
      key: "6",
      title: "ผู้ลงนาม",
      content: <div className="p-2 text-gray-500">ยังไม่มีฟอร์ม</div>,
    }
  ];

  return (
    <div className="flex flex-col gap-4 mt-8">
      {panels.map((panel) => {
        const isActive = activeKeys.includes(panel.key);
        return (
          <div
            key={panel.key}
            className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 transition-all"
          >
            <div
              className="flex items-center justify-between cursor-pointer select-none"
              onClick={() => handleToggle(panel.key)}
            >
              <div className="flex items-center gap-2 font-medium text-gray-800">
                <DownOutlined
                  className={`text-[#009640] text-[13px] transition-transform ${
                    isActive ? "rotate-0" : "-rotate-90"
                  }`}
                />
                {panel.title}
              </div>
            </div>


            <div
              className={`transition-all duration-500 overflow-hidden ${
                isActive ? "max-h-[1000px] opacity-100 mt-4" : "max-h-0 opacity-0"
              }`}
            >
              {panel.content}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DropdownInline;


