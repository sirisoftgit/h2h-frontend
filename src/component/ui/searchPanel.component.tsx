import React, { useState } from "react";

interface SearchPanelProps {
  width?: string;
  children?: React.ReactNode;
}

const SearchPanel: React.FC<SearchPanelProps> = ({
  width = "max-w-md",
  children,
}) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div
      className={`bg-white border border-gray-200 rounded-lg shadow-sm p-6 mx-auto transition-all duration-300 ${width}`}
    >
      <div className="flex justify-between items-center mb-4">
        <h6 className="text-lg font-semibold text-start text-[#131413]">
          ค้นหา
        </h6>

        {/*  ปุ่มพับ/เปิดแบบ Icon */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-center w-9 h-9 rounded-md border  transition-all duration-200"
        >
          <img
            src="/icons/Vector1.2.svg"
            alt="toggle search"
            className={`w-5 h-5 transition-transform duration-300 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>
      </div>

      {/* ส่วนเนื้อหาที่พับได้ */}
      <div
        className={`overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-3">{children}</div>
      </div>
    </div>
  );
};

export default SearchPanel;
