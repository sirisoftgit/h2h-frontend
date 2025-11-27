import React, { JSX, useEffect, useRef, useState } from "react";
import { MenuOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { Link, useLocation } from "react-router-dom";
import CardProfile from "./cardprofile.component";
import { JsxElement } from "typescript";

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
  const [activeSubIndex, setActiveSubIndex] = useState<string | null>(null);
  const [activePath, setActivePath] = useState<string | null>(null);

  const [showCard, setShowCard] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  //  เมนู (มีชั้นที่ 3)
  const menuItems: IMenuItem[] = [
    {
      icon: "/iconsidebar/dashboard.svg",
      label: "รายงาน",
    },
    {
      icon: "/iconsidebar/document.svg",
      label: "สัญญาหลักประกันทางธุรกิจ",
    },
    {
      icon: "/iconsidebar/edit.svg",
      label: "จดทะเบียนสัญญาหลัก<br>ประกันทางธุรกิจ",
    },
    {
      icon: "/iconsidebar/mail.svg",
      label: "การมอบหมายงาน",
    },
    {
      icon: "/iconsidebar/search.svg",
      label: "ค้นหาสัญญาหลักประกัน<br>ทางธุรกิจ"
    },
    {
      icon: "/iconsidebar/setting.svg",
      label: "การตั้งค่า",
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
      icon: "/iconsidebar/key.svg",
      label: "การจัดการ Master Data",
      children: [
        {
          label: "ข้อมูลระบบ",
          href: "/master/systemdata",
        },
        {
          label: "ข้อมูลที่อยู่",
          href: "/master/addressdata",
        },
        {
          label: "ข้อมูลบุคคลธรรมดา",
          href: "/master/personaldata",
        },
        {
          label: "ข้อมูลนิติบุคคล",
          href: "/master/corporationdata",
        },
        {
          label: "ข้อมูลหลักประกัน",
          href: "/master/collateraldata",
        },
        {
          label: "ข้อมูลเอกสารอ้างอิง",
          href: "/master/referencedata",
        },
      ],
    },
    { icon: "", label: "การจับคู่ข้อมูลระหว่างระบบ" },
    { icon: "", label: "การตั้งค่าการแจ้งเตือน" },
  ];

  useEffect(() => {
    const currentPath = location.pathname;
    console.log(currentPath)
    let foundActiveRoute = false

    menuItems.forEach((menu, index) => {
      if (foundActiveRoute) return;
      if (menu.children) {
        menu.children.forEach((submenu) => {
          if (foundActiveRoute) return;
          if (submenu.children) {
            submenu.children.forEach((sublevel3) => {
              if (foundActiveRoute) return;
              if (sublevel3.href) {
                if (currentPath.includes(sublevel3.href)) {
                  setActivePath(sublevel3.href)
                  foundActiveRoute = true
                }
              }
            })
            if (foundActiveRoute) {
              setActiveSubIndex(submenu.label)
            }
            if (submenu.href) {
              if (currentPath.includes(submenu.href)) {
                setActivePath(submenu.href)
                setActiveSubIndex(submenu.label)
                foundActiveRoute = true
              }
            }
          }
        })
      }
      if (foundActiveRoute) {
        setActiveIndex(index)
      }
      if (menu.href) {
        if (currentPath.includes(menu.href)) {
          setActivePath(menu.href)
          setActiveIndex(index)
          foundActiveRoute = true
        }
      }
    })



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

  const handleClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleSubClick = (labelOrHref?: string) => {
    if (activeSubIndex === labelOrHref) {
      setActiveSubIndex(null);
    } else {
      setActiveSubIndex(labelOrHref || null);
    }
  };

  const handleLinkClick = (href?: string) => {
    if (activeSubIndex === href) {
      setActivePath(null);
    } else {
      setActivePath(href || null);
    }
  };

  const renderSubmenu = (children: IMenuItem[], level = 1): JSX.Element => {
    const margin = (level * 20).toString()

    return (
      <>
        {
          children.map((submenu, subindex) => {
            return <li key={subindex} className={`${level == 2 ? "ml-[20px]" : level == 3 ? "ml-[40px]" : ""} mr-2 mt-1`}>
              {
                submenu.children ?
                  <>
                    <div
                      className={`flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                        ${activeSubIndex === submenu.label
                          ? /*"bg-[#00b34e] text-[#FFFFFF]"*/""
                          : "text-gray-800 hover:bg-gray-200 hover:text-green-700"
                        }`}
                      onClick={() => handleSubClick(submenu.label)}
                    >
                      <p className="text-[14px] font-medium leading-[18px] flex-1 text-left whitespace-break-spaces"
                        dangerouslySetInnerHTML={{ __html: submenu.label }}>
                      </p>

                      {submenu.children && (
                        <img
                          src="/iconsidebar/Ant-Menu-Submenu-Arrow-Up.svg"
                          alt="expand"
                          className={`w-[12px] h-[12px] ml-auto mr-[12px] transition-transform duration-200 translate-y-[-1px] ${activeSubIndex === submenu.label ? "rotate-180" : ""
                            } ${activeSubIndex === submenu.label
                              ? /*"filter invert"*/""
                              : ""
                            }`}
                        />
                      )}
                    </div>
                    <ul className="m-0 p-0">
                      {activeSubIndex === submenu.label && renderSubmenu(submenu.children, 2)}
                    </ul>
                  </>
                  : <div key={subindex} className={`rounded-[10px] overflow-hidden`}>
                    <Link
                      to={submenu.href || "#"}
                      onClick={() => handleLinkClick(submenu.href)}
                      className={`flex items-center w-full text-[14px] pl-4 pr-4 py-[10px] transition-all duration-200
                              ${activePath === submenu.href
                          ? "bg-[#ffffff] text-[#007A3D]"
                          : "text-gray-700 hover:bg-gray-200 hover:text-green-700"
                        }`}
                    >
                      <p className="text-[14px] font-medium leading-[18px] flex-1 text-left whitespace-break-spaces"
                        dangerouslySetInnerHTML={{ __html: submenu.label }}>
                      </p>
                    </Link>
                  </div>
              }
            </li>
          })
        }
      </>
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
        <ul className="m-0 p-0">
          {menuItems.map((item, index) => (
            <li key={index} className="flex flex-col ml-2 mr-2 mt-1 ">
              {/* 🔹 เมนูหลัก */}
              {
                item.children ? <>
                  <div
                    className={`flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                  ${activeIndex === index
                        ? "bg-[#009640] text-[#FFFFFF]"
                        : "text-gray-800 hover:bg-gray-200 hover:text-green-700"
                      }`}
                    onClick={() => handleClick(index)}
                  >
                    {item.icon ? (
                      <img src={item.icon} alt="icon" className={
                        `w-5 h-5 mr-3 ${activeIndex === index
                          ? "filter invert"
                          : ""
                        }`
                      } />
                    ) : (
                      <span className="w-5 h-5 mr-3 inline-block"></span>
                    )}

                    <p className="text-[14px] font-semibold leading-[18px] flex-1 text-left whitespace-break-spaces"
                      dangerouslySetInnerHTML={{ __html: item.label }}>
                    </p>

                    {item.children && (
                      <img
                        src="/iconsidebar/Ant-Menu-Submenu-Arrow-Up.svg"
                        alt="expand"
                        className={`w-[12px] h-[12px] ml-auto mr-[12px] transition-transform duration-200 translate-y-[-1px] ${activeIndex === index ? "rotate-180" : ""
                          } ${activeIndex === index
                            ? "filter invert"
                            : ""
                          }`}
                      />
                    )}
                  </div>
                  <ul className="m-0 p-0">
                    {item.children && activeIndex === index && renderSubmenu(item.children, 2)}
                  </ul>
                </> : <>
                  <Link
                    to={item.href ? item.href : ""}
                    className={`flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                  ${activeIndex === index
                        ? "bg-[#009640] text-[#FFFFFF]"
                        : "text-gray-800 hover:bg-gray-200 hover:text-green-700"
                      }`}
                    onClick={() => handleClick(index)}
                  >
                    {item.icon ? (
                      <img src={item.icon} alt="icon" className={
                        `w-5 h-5 mr-3 ${activeIndex === index
                          ? "filter invert"
                          : ""
                        }`
                      } />
                    ) : (
                      <span className="w-5 h-5 mr-3 inline-block"></span>
                    )}

                    <p className="text-[14px] font-semibold leading-[18px] flex-1 text-left whitespace-break-spaces"
                      dangerouslySetInnerHTML={{ __html: item.label }}>
                    </p>
                  </Link>
                </>
              }
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
