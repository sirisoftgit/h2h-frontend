import React from "react";

interface ILayoutProps {
  header?: string;
  children: React.ReactNode;
  className?: string;
  minHeightScreen?:boolean
}

const Layout = ({ header, children, className = "" ,minHeightScreen=true}: ILayoutProps) => {
  return (
    <div className={`${minHeightScreen?"min-h-[calc(100vh-40px-70px)]":""} w-full bg-[#f4f4f4] pt-6 pb-5 flex justify-center ${className}`}>
      <div className="w-full max-w-screen">
        {/* ส่วนหัว */}
        <div className="max-w-[90%] md:max-w-[95%] mx-auto mt-6">
        {header && (
          <h1 className="text-[32px] font-semibold text-black mb-6 text-start">
            {header}
          </h1>
        )}

        {/* ส่วนเนื้อหา: align แนวเดียวกับ header เสมอ */}
        <div className="[&>*]:w-full mt-10">
          {children}
        </div>
        </div>
      </div>
    </div>
  );
}

export default Layout;



