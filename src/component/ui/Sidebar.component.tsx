import React, { useEffect, useRef, useState } from "react";
import { MenuOutlined, DownOutlined, UpOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { Link } from "react-router-dom";
import CardProfile from "./cardprofile.component";

interface SidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

interface MenuItem {
  icon?: string;
  label: string;
  href?: string;
  children?: MenuItem[];
}

const Sidebar: React.FC<SidebarProps> = ({ open, setOpen }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [submenuOpen, setSubmenuOpen] = useState<number | null>(null);
  const [showCard, setShowCard] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // ถ้าคลิกนอก element cardRef -> ให้ปิด card
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        setShowCard(false);
      }
    };

    // เพิ่ม event listener ตอนเปิดการ์ด
    if (showCard) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    // ลบ listener ตอนปิดหรือ unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showCard]);

  //  เมนู (มีชั้นที่ 3)
  const menuItems: MenuItem[] = [
    {
      icon: "/icons/Vector12.svg",
      label: "จัดการมาสเตอร์",
      children: [
        {
          label: "รายการ 1",
          children: [
            { label: "ย่อย 1.1", href: "/sub1_1" },
            { label: "ย่อย 1.2", href: "/sub1_2" },
          ],
        },
        { label: "รายการ 2", href: "/sub2" },
      ],
    },
    { icon: "/icons/Vector1.svg", label: "สัญญาหลักประกัน", href: "#" },
    { icon: "/icons/18.svg", label: "ตรวจสอบสัญญาหลักประกัน", href: "#" },
    { icon: "/icons/20.svg", label: "มอบหมายงาน", href: "#" },
    {
      icon: "/icons/Vector1.svg",
      label: "ค้นหาสัญญาหลักประกัน",
      href: "/SearchForm",
    },
    { icon: "/icons/1.svg", label: "รายงานแดชบอร์ด", href: "#" },
    { icon: "/icons/19.svg", label: "ประวัติการใช้งาน", href: "#" },
  ];

  const handleClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
    setSubmenuOpen(submenuOpen === index ? null : index);
  };

  // Recursive function แสดงเมนูย่อย
  const renderSubmenu = (children: MenuItem[], level = 1) => {
    // เยื้องเฉพาะระดับย่อย
    const indent = level > 1 ? 20 : 0;

    return (
      <ul style={{ paddingLeft: `${indent}px`, marginLeft: 0 }}>
        {children.map((sub, subIndex) => (
          <li key={subIndex} className="mt-1">
            {sub.children ? (
              <details className="group">
                <summary
                  className="flex items-center justify-start w-full text-left cursor-pointer py-2 text-gray-700 hover:bg-gray-100 rounded-md"
                  style={{ paddingLeft: "1rem" }}
                >
                  <span>{sub.label}</span>
                  <DownOutlined className="text-[12px] group-open:rotate-180 transition-transform ml-auto mr-5  " />
                </summary>

                <div className="mt-1">
                  {renderSubmenu(sub.children, level + 1)}
                </div>
              </details>
            ) : (
              <Link
                to={sub.href || "#"}
                className="block text-gray-700 text-[14px] py-2 rounded-md hover:bg-gray-100 transition w-full text-left"
                style={{ paddingLeft: "1rem" }}
              >
                {sub.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full h-[70px] bg-white shadow-md flex justify-between items-center px-4 z-[9999]">
        <div className="flex items-center">
          <Button
            type="text"
            icon={<MenuOutlined className="text-gray-700 text-lg" />}
            onClick={() => setOpen(!open)}
            className="mr-3"
          />
          <img
            src="/imges/baac-header-hover.png"
            alt="BAAC Logo"
            className="h-[50px] object-contain"
          />
        </div>

        <div className="relative flex items-center">
          <div
            onClick={() => setShowCard(!showCard)}
            className="cursor-pointer flex items-center"
          >
            <img
              src="/icons/Container.svg"
              alt="profile"
              className="w-[60px] h-[70px] mr-2"
            />
          </div>

          {showCard && (
            <div
              ref={cardRef} // ✅ เพิ่มตรงนี้
              className="absolute top-[70px] right-0 z-[1000]"
            >
              <CardProfile />
            </div>
          )}
        </div>
      </nav>

      {/* Sidebar */}
      <div
        className={`fixed top-[70px] left-0 w-[270px] h-[calc(100vh-70px)] bg-white shadow-[2px_0_10px_rgba(0,0,0,0.1)] overflow-y-auto transition-all duration-300 ease-in-out z-[1030]
        ${open ? "translate-x-0" : "-translate-x-[270px]"}
        scrollbar-thin scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 scrollbar-track-transparent`}
      >
        <ul className="list-none m-0 p-0">
          {menuItems.map((item, index) => (
            <li key={index} className="flex flex-col">
              <div
                className={`flex items-center px-5 py-3 text-[14px] font-semibold mt-2 rounded-md cursor-pointer transition-all duration-200
                  ${
                    activeIndex === index
                      ? "bg-[#007a3d] text-white"
                      : "text-gray-800 hover:bg-gray-100 hover:text-green-700"
                  }`}
                onClick={() => handleClick(index)}
              >
                {item.icon && (
                  <img
                    src={item.icon}
                    alt="icon"
                    className={`w-5 h-5 mr-3 ${
                      activeIndex === index ? "filter invert" : ""
                    }`}
                  />
                )}
                {item.label}
                {item.children &&
                  (submenuOpen === index ? (
                    <UpOutlined className="ml-auto text-[12px]" />
                  ) : (
                    <DownOutlined className="ml-auto text-[12px]" />
                  ))}
              </div>

              {/* Submenu แบบ Recursive */}
              {item.children &&
                submenuOpen === index &&
                renderSubmenu(item.children)}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
