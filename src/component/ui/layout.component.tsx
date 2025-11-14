import React from "react";

interface ILayoutProps {
  header?: string;
  children: React.ReactNode;
  className?: string;
}

const Layout = ({ header, children, className = "" }: ILayoutProps) => {
  return (
    <div className={`min-h-screen w-full bg-[#f4f4f4] py-10 flex justify-center ${className}`}>
      <div className="w-full max-w-screen">
        {/* ส่วนหัว */}
        <div className="px-10">
        {header && (
          <h1 className="text-2xl font-semibold text-black mb-6 text-start">
            {header}
          </h1>
        )}

        {/* ส่วนเนื้อหา: align แนวเดียวกับ header เสมอ */}
        <div className="[&>*]:w-full">
          {children}
        </div>
        </div>
      </div>
    </div>
  );
}

export default Layout;



