import React from "react";

interface LayoutProps<T = Record<string, unknown>> {
  header?: string;
  children: React.ReactNode;
  className?: string;
}

function Layout<T>({ header, children, className = "" }: LayoutProps<T>) {
  return (
    <div className={`min-h-screen w-full bg-[#f4f4f4] py-10 flex justify-center ${className}`}>
      <div className="w-full max-w-7xl">
        {/* ส่วนหัว */}
        {header && (
          <h1 className="text-2xl font-semibold text-black mb-6 px-14 text-start">
            {header}
          </h1>
        )}

        {/* ส่วนเนื้อหา: align แนวเดียวกับ header เสมอ */}
        <div className="px-6 [&>*]:m-0 [&>*]:p-0 [&>*]:w-full">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;



