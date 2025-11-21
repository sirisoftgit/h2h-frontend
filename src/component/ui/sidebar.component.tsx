import React, { useEffect, useRef, useState } from "react";
import { MenuOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { Link } from "react-router-dom";
import CardProfile from "./cardprofile.component";

interface ISidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

interface IMenuItem {
  icon?: string;
  label: string;
  href?: string;
  children?: IMenuItem[];
}

const Sidebar: React.FC<ISidebarProps> = ({ open, setOpen }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [submenuOpen, setSubmenuOpen] = useState<number | null>(null);
  const [activeSubIndex, setActiveSubIndex] = useState<string | null>(null);

  const [showCard, setShowCard] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleSubClick = (labelOrHref?: string) => {
    if (activeSubIndex === labelOrHref) {
      setActiveSubIndex(null);
    } else {
      setActiveSubIndex(labelOrHref || null);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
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
  const menuItems: IMenuItem[] = [
    {
      icon: "/iconsidebar/icon-wrapper.svg",
      label: "รายงานแดชบอร์ด",
    },
    {
      icon: "/iconsidebar/icon-wrapper (1).svg",
      label: "สัญญาหลักประกัน(สาขา)",
      href: "#",
    },
    {
      icon: "/iconsidebar/icon-wrapper (3).svg",
      label: "ตรวจสอบสัญญาหลักประกัน(สำนักงานใหญ่)",
      href: "#",
    },
    {
      icon: "/iconsidebar/icon-wrapper (4).svg",
      label: "มอบหมายงาน",
      href: "#",
    },
    {
      icon: "/iconsidebar/icon-wrapper (5).svg",
      label: "การตั้งค่า",
      href: "/SearchForm",
      children: [
        {
          label: "การจัดการสิทธิ์ผู้ใช้งาน",
          children: [
            { label: "การจัดการผู้ใช้งาน", href: "/master/user/list" },
            { label: "การจัดการสิทธิ์", href: "/master/role/list" },
          ],
        },
      ],
    },
    {
      icon: "",
      label: "การจัดการ Master Data",
      href: "#",
      children: [
        {
          label: "ข้อมูลระบบ",
          href: "/master/systemData",
        },
        {
          label: "ข้อมูลที่อยู่",
          href: "/master/addressData",
        },
        {
          label: "ข้อมูลบุคคลธรรมดา",
          href: "/master/personalData",
        },
        {
          label: "ข้อมูลนิติบุคคล",
          href: "/master/corporationData",
        },
        {
          label: "ข้อมูลหลักประกัน",
          href: "/master/collateralData",
        },
                {
          label: "ข้อมูลเอกสารอ้างอิง",
          href: "/master/referenceData",
        },
      ],
    },
    { icon: "", label: "การจับคู่ข้อมูลระหว่างระบบ", href: "#" },
    { icon: "", label: "การตั้งค่าการแจ้งเตือน", href: "#" },
  ];

  const handleClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
    setSubmenuOpen(submenuOpen === index ? null : index);
  };

  const renderSubmenu = (children: IMenuItem[], level = 1) => {
    const indent = level > 2 ? 24 : 0;

    const topSpacing = level === 2 ? "mt-[10px]" : "mt-[5px]";

    return (
      <ul
        style={{
          paddingLeft: `${indent}px`,
          marginLeft: 0,
        }}
        className="space-y-[4px]"
      >
        {children.map((sub, subIndex) => (
          <li key={subIndex} className={`${topSpacing}`}>
            {sub.children ? (
              <details className="group">
                <summary
                  onClick={() => handleSubClick(sub.label)}
                  className={`flex items-center w-full py-2 text-[14px] cursor-pointer transition-all duration-200
                  ${
                    activeSubIndex === sub.label
                      ? "bg-[#EDFFEB] text-[#007A3D] border-r-4 border-[#007A3D]"
                      : "text-gray-700 hover:bg-gray-100 hover:text-green-700"
                  }`}
                  style={{
                    paddingLeft: "3.25rem",
                    paddingRight: "1rem",
                    borderRadius: 0,
                  }}
                >
                  <span className="font-medium">{sub.label}</span>
                  <img
                    src="/iconsidebar/Ant-Menu-Submenu-Arrow-Up.svg"
                    alt="expand"
                    className={`w-[12px] h-[12px] ml-auto mr-[12px] transition-transform duration-200 translate-y-[-1px] ${
                      activeSubIndex === sub.label ? "rotate-180" : ""
                    }`}
                  />
                </summary>

                <div className="mt-[2px]">
                  {renderSubmenu(sub.children, level + 1)}
                </div>
              </details>
            ) : (
              <Link
                to={sub.href || "#"}
                onClick={() => handleSubClick(sub.href)}
                className={`flex items-center w-full text-[14px] py-2 transition-all duration-200
                ${
                  activeSubIndex === sub.href
                    ? "bg-[#EDFFEB] text-[#007A3D] border-r-4 border-[#007A3D]"
                    : "text-gray-700 hover:bg-gray-100 hover:text-green-700"
                }`}
                style={{
                  paddingLeft: "3.25rem",
                  paddingRight: "1rem",
                  borderRadius: 0,
                }}
              >
                <span className="text-[14px] font-medium leading-[18px] whitespace-normal break-words block">
                  {sub.label}
                </span>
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
      <nav className="fixed top-0 left-0 w-full h-[70px] bg-white shadow-md flex justify-between items-center px-4 z-[9999] max-[100vw]:">
        <div className="flex items-center">
          <Button
            type="text"
            icon={<MenuOutlined className="text-gray-700 text-lg" />}
            onClick={() => setOpen(!open)}
            className="mr-3"
          />
          <img
            src="/images/baac-header-hover.png"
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
              ref={cardRef}
              className="absolute top-[70px] right-0 z-[1000] scale-90 origin-top-right"
            >
              <CardProfile />
            </div>
          )}
        </div>
      </nav>

      {/* Sidebar */}
      <div
        className={`fixed top-[70px] left-0 w-[270px]  h-[calc(100vh-70px)] bg-white shadow-[2px_0_10px_rgba(0,0,0,0.1)] overflow-y-auto transition-all duration-300 ease-in-out z-[1030]
        ${open ? "translate-x-0" : "-translate-x-[270px]"}
        scrollbar-thin scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 scrollbar-track-transparent`}
      >
        <ul className="list-none m-0 p-0 ">
          {menuItems.map((item, index) => (
            <li key={index} className="flex flex-col">
              {/* 🔹 เมนูหลัก */}
              <div
                className={`flex items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] font-semibold mt-1 cursor-pointer transition-all duration-200
  ${
    activeIndex === index
      ? "bg-[#EDFFEB] text-[#007A3D] border-r-4 border-[#007A3D]"
      : "text-gray-800 hover:bg-gray-100 hover:text-green-700"
  }`}
                onClick={() => handleClick(index)}
              >
                {item.icon ? (
                  <img src={item.icon} alt="icon" className="w-5 h-5 mr-3" />
                ) : (
                  <span className="w-5 h-5 mr-3 inline-block"></span>
                )}

                <span className="text-[14px] font-medium leading-[18px] flex-1 text-left">
                  {item.label}
                </span>

                {item.children && (
                  <img
                    src="/iconsidebar/Ant-Menu-Submenu-Arrow-Up.svg"
                    alt="expand"
                    className={`w-[12px] h-[12px] ml-auto mr-[12px] transition-transform duration-200 translate-y-[-1px] ${
                      submenuOpen === index ? "rotate-180" : ""
                    }`}
                  />
                )}
              </div>

              {item.children &&
                submenuOpen === index &&
                renderSubmenu(item.children, 2)}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
