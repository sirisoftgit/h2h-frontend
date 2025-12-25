import React, { JSX, useEffect, useRef, useState } from "react";
import { MenuOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { Link, useLocation } from "react-router-dom";
import CardProfile from "./cardprofile.component";
import NotifyButton from "./notifybutton.component";
import UserInfo from "./userinfo.cpmponent";

interface ISidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

interface IMenuItem {
  icon?: string;
  label: string;
  href?: string;
  children?: IMenuItem[];
  accessCategoryId?: number[];
  accessItemId?: number[];
  bypass?: boolean;
}

const Sidebar: React.FC<ISidebarProps> = ({ open, setOpen }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeSubIndex, setActiveSubIndex] = useState<string | null>(null);
  const [activePath, setActivePath] = useState<string | null>(null);

  const [accessCat, setAccessCat] = useState<number[]>([]);
  const [accessItem, setAccessItem] = useState<number[]>([]);

  const [showCard, setShowCard] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const location = useLocation();

  //  เมนู (มีชั้นที่ 3)
  /*const menuItems: IMenuItem[] = [
    {
      icon: "/iconsidebar/dashboard.svg",
      label: "รายงาน",
      accessCategoryId: undefined,
    },
    {
      icon: "/iconsidebar/document.svg",
      label: "สัญญาหลักประกันทางธุรกิจ",
      accessCategoryId: undefined,
    },
    {
      icon: "/iconsidebar/edit.svg",
      label: "จดทะเบียนสัญญาหลัก<br>ประกันทางธุรกิจ",
      accessCategoryId: 3,
    },
    {
      icon: "/iconsidebar/mail.svg",
      label: "การมอบหมายงาน",
      accessCategoryId: undefined,
    },
    {
      icon: "/iconsidebar/search.svg",
      label: "ค้นหาสัญญาหลักประกัน<br>ทางธุรกิจ",
      accessCategoryId: undefined,
    },
    {
      icon: "/iconsidebar/setting.svg",
      label: "การตั้งค่า",
      accessCategoryId: undefined,
      bypass: true,
      children: [
        {
          label: "การจัดการสิทธิผู้ใช้งาน",
          accessCategoryId: 1,
          children: [
            {
              label: "การจัดการผู้ใช้งาน", href: "/master/user/list",
              accessItemId: 1,
            },
            {
              label: "การจัดการสิทธิ", href: "/master/role/list",
              accessItemId: 2,
            },
          ],
        },
        {
          label: "การตั้งค่าการแจ้งเตือน",
          accessCategoryId: undefined,
        }
      ],
    },
    {
      icon: "/iconsidebar/key.svg",
      label: "การจัดการ Master Data",
      accessCategoryId: 2,
      children: [
        {
          label: "ข้อมูลระบบ",
          href: "/master/systemdata",
          accessCategoryId: 9,
        },
        {
          label: "ข้อมูลที่อยู่",
          href: "/master/addressdata",
          accessCategoryId: 10,
        },
        {
          label: "ข้อมูลบุคคลธรรมดา",
          href: "/master/personaldata",
          accessCategoryId: 11,
        },
        {
          label: "ข้อมูลนิติบุคคล",
          href: "/master/corporationdata",
          accessCategoryId: 12,
        },
        {
          label: "ข้อมูลหลักประกัน",
          href: "/master/collateraldata",
          accessCategoryId: 13,
        },
        {
          label: "ข้อมูลเอกสารอ้างอิง",
          href: "/master/referencedata",
          accessCategoryId: 14,
        },
      ],
    },
  ];*/
  const [menuItems] = useState<IMenuItem[]>([
    {
      icon: "/iconsidebar/dashboard.svg",
      label: "รายงาน",
      bypass:true,
      children: [{
        label:"รายงานตามประเภทคำขอ<br>และประเภทผลิตภัณฑ์สินเชื่อ",
        bypass:true,
        href:"/report/report-requesttype-cbsproduct",
      },{
        label:"รายงานบัญชีเงินกู้ / หนังสือ<br>ค้ำประกันใกล้ครบกำหนดชำระ",
        bypass:true,
        href:"/report/report-debtoraccount",
      },{
        label:"รายงานสถิติจำนวนผู้ใช้งาน",
        bypass:true,
        href:"/report/report-statistic",
      },{
        label:"รายงานสถานะคำขอ",
        bypass:true,
        href:"/report/report-requeststatus",
      }]
    },
    {
      icon: "/iconsidebar/document.svg",
      label: "สัญญาหลักประกันทางธุรกิจ",
      accessCategoryId: [3],
      href:"/request-form",
    },
    {
      icon: "/iconsidebar/edit.svg",
      label: "จดทะเบียนสัญญาหลัก<br>ประกันทางธุรกิจ",
      accessCategoryId: [4],
      href:"/maker-checker-task",
    },
    {
      icon: "/iconsidebar/mail.svg",
      label: "การมอบหมายงาน",
      accessCategoryId: [5],
      children: [
        {
          label: "การมอบหมายงาน",
          accessCategoryId: [5],
          href:"/super-checker-assign",
        },
        {
          label: "รายงานกำกับติดตามสถานะงาน",
          accessCategoryId: [5],
          href:"/super-checker-report",
        },
      ],
    },
    {
      icon: "/iconsidebar/search.svg",
      label: "ค้นหาสัญญาหลักประกัน<br>ทางธุรกิจ",
      bypass: true,
      href:"/loan-officer",
    },
    {
      icon: "/iconsidebar/setting.svg",
      label: "การตั้งค่า",
      accessCategoryId: [22],
      children: [
        {
          label: "การจัดการสิทธิผู้ใช้งาน",
          accessCategoryId: [1],
          children: [
            {
              label: "การจัดการผู้ใช้งาน",
              href: "/setting/user/list",
              accessItemId: [1],
            },
            {
              label: "การจัดการสิทธิ",
              href: "/setting/role/list",
              accessItemId: [2],
            },
          ],
        },
        {
          label: "การตั้งค่าการแจ้งเตือน",
          accessCategoryId: [8],
        },
      ],
    },
    {
      icon: "/iconsidebar/key.svg",
      label: "การจัดการ Master Data",
      accessCategoryId: [2],
      children: [
        {
          label: "ข้อมูลระบบ",
          href: "/master/systemdata",
          accessCategoryId: [9],
        },
        {
          label: "ข้อมูลที่อยู่",
          href: "/master/addressdata",
          accessCategoryId: [10],
        },
        {
          label: "ข้อมูลบุคคลธรรมดา",
          href: "/master/personaldata",
          accessCategoryId: [11],
        },
        {
          label: "ข้อมูลนิติบุคคล",
          href: "/master/corporationdata",
          accessCategoryId: [12],
        },
        {
          label: "ข้อมูลหลักประกัน",
          href: "/master/collateraldata",
          accessCategoryId: [13],
        },
        {
          label: "ข้อมูลเอกสารอ้างอิง",
          href: "/master/referencedata",
          accessCategoryId: [14],
        },
      ],
    },
  ]);

  useEffect(() => {
    const accessibleCategory = localStorage.getItem("accessCategory");
    const accessibleCategoryArray: number[] = JSON.parse(
      accessibleCategory ?? "[]"
    );
    setAccessCat(accessibleCategoryArray);
    const accessibleItem = localStorage.getItem("accessItem");
    const accessibleItemArray: number[] = JSON.parse(accessibleItem ?? "[]");
    setAccessItem(accessibleItemArray);

    const currentPath = location.pathname;
    let foundActiveRoute = false;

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
                  setActivePath(sublevel3.href);
                  foundActiveRoute = true;
                }
              }
            });
            if (foundActiveRoute) {
              setActiveSubIndex(submenu.label);
            }
          } else if (submenu.href) {
            if (currentPath.includes(submenu.href)) {
              setActivePath(submenu.href);
              setActiveSubIndex(submenu.label);
              foundActiveRoute = true;
            }
          }
        });
      }
      if (foundActiveRoute) {
        setActiveIndex(index);
      }
      if (menu.href) {
        if (currentPath.includes(menu.href)) {
          setActivePath(menu.href);
          setActiveIndex(index);
          foundActiveRoute = true;
        }
      }
    });

    const handleClickOutside = (event: MouseEvent) => {
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        setShowCard(false);
      }
    };

    // เพิ่ม event listener ตอนเปิดการ์ด
    if (showCard) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    // const handleClickOutsideNav = (event: MouseEvent) => {
    //   if (navRef.current && !navRef.current.contains(event.target as Node)) {
    //     setOpen(false);
    //   }
    // };

    /*if (open) {
      document.addEventListener("mousedown", handleClickOutsideNav);
    }*/

    // ลบ listener ตอนปิดหรือ unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      //document.removeEventListener("mousedown", handleClickOutsideNav);
    };
  }, [showCard,open, location, menuItems]);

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
    return (
      <>
        {children.map((submenu, subindex) => {
          return (
            <li
              key={subindex}
              className={`${level === 2 ? "ml-[20px]" : level === 3 ? "ml-[20px]" : ""
                } mr-2`}
            >
              {submenu.bypass ? (
                <>
                  {submenu.children ? (
                    <>
                      <div
                        className={`mt-1 flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                        ${activeSubIndex === submenu.label
                            ? /*"bg-[#00b34e] text-[#FFFFFF]"*/ "bg-transparent"
                            : "text-gray-800 hover:bg-gray-200 hover:text-green-700 "
                          } 
                          ${level === 2 ? "font-medium" : level === 3 ? "font-normal" : ""}
                          `}
                        onClick={() => handleSubClick(submenu.label)}
                      >
                        <p
                          className="text-[14px] leading-[18px] flex-1 text-left whitespace-break-spaces"
                          dangerouslySetInnerHTML={{ __html: submenu.label }}
                        ></p>

                        {submenu.children && (
                          <img
                            src="/iconsidebar/Ant-Menu-Submenu-Arrow-Up.svg"
                            alt="expand"
                            className={`w-[12px] h-[12px] ml-auto mr-[12px] transition-transform duration-200 translate-y-[-1px] ${activeSubIndex === submenu.label
                              ? "rotate-180"
                              : ""
                              } ${activeSubIndex === submenu.label
                                ? /*"filter invert"*/ ""
                                : ""
                              }`}
                          />
                        )}
                      </div>
                      <ul className="m-0 p-0">
                        {activeSubIndex === submenu.label &&
                          renderSubmenu(submenu.children, level+1)}
                      </ul>
                    </>
                  ) : (
                    <div
                      key={subindex}
                      className={`mt-1 rounded-[10px] overflow-hidden`}
                    >
                      <Link
                        to={submenu.href || "#"}
                        onClick={() => handleLinkClick(submenu.href)}
                        className={`flex items-center w-full text-[14px] pl-4 pr-4 py-[10px] transition-all duration-200
                              ${activePath === submenu.href
                            ? "bg-[#ffffff] text-[#007A3D]"
                            : "text-gray-700 hover:bg-gray-200 hover:text-green-700"
                          }
                          ${level === 2 ? "font-medium" : level === 3 ? "font-normal" : ""}
                          `}
                      >
                        <p
                          className="text-[14px] leading-[18px] flex-1 text-left whitespace-break-spaces"
                          dangerouslySetInnerHTML={{ __html: submenu.label }}
                        ></p>
                      </Link>
                    </div>
                  )}
                </>
              ) : submenu.accessCategoryId ? (
                <>
                  {submenu.accessCategoryId.some(subCat=>(accessCat.includes(subCat)))  && (
                    <>
                      {submenu.children ? (
                        <>
                          <div
                            className={`mt-1 flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                        ${activeSubIndex === submenu.label
                                ? /*"bg-[#00b34e] text-[#FFFFFF]"*/ "bg-transparent font-medium"
                                : "text-gray-800 hover:bg-gray-200 hover:text-green-700"
                              }`}
                            onClick={() => handleSubClick(submenu.label)}
                          >
                            <p
                              className="text-[14px] leading-[18px] flex-1 text-left whitespace-break-spaces"
                              dangerouslySetInnerHTML={{
                                __html: submenu.label,
                              }}
                            ></p>

                            {submenu.children && (
                              <img
                                src="/iconsidebar/Ant-Menu-Submenu-Arrow-Up.svg"
                                alt="expand"
                                className={`w-[12px] h-[12px] ml-auto mr-[12px] transition-transform duration-200 translate-y-[-1px] ${activeSubIndex === submenu.label
                                  ? "rotate-180"
                                  : ""
                                  } ${activeSubIndex === submenu.label
                                    ? /*"filter invert"*/ ""
                                    : ""
                                  }`}
                              />
                            )}
                          </div>
                          <ul className="m-0 p-0">
                            {activeSubIndex === submenu.label &&
                              renderSubmenu(submenu.children, level+1)}
                          </ul>
                        </>
                      ) : (
                        <div
                          key={subindex}
                          className={`mt-1 rounded-[10px] overflow-hidden`}
                        >
                          <Link
                            to={submenu.href || "#"}
                            onClick={() => handleLinkClick(submenu.href)}
                            className={`flex items-center w-full text-[14px] pl-4 pr-4 py-[10px] transition-all duration-200
                              ${activePath === submenu.href
                                ? "bg-transparent text-[#007A3D]"
                                : "text-gray-700 hover:bg-gray-200 hover:text-green-700"
                              }
                              ${level === 2 ? "font-medium" : level === 3 ? "font-normal" : ""}
                              `}
                          >
                            <p
                              className="text-[14px] leading-[18px] flex-1 text-left whitespace-break-spaces"
                              dangerouslySetInnerHTML={{
                                __html: submenu.label,
                              }}
                            ></p>
                          </Link>
                        </div>
                      )}
                    </>
                  )}
                </>
              ) : submenu.accessItemId ? (
                <>
                  {submenu.accessItemId.some(subItem=>(accessItem.includes(subItem))) && (
                    <>
                      {submenu.children ? (
                        <>
                          <div
                            className={`mt-1 flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                        ${activeSubIndex === submenu.label
                                ? /*"bg-[#00b34e] text-[#FFFFFF]"*/ "bg-transparent font-medium"
                                : "text-gray-800 hover:bg-gray-200 hover:text-green-700"
                              }
                              ${level === 2 ? "font-medium" : level === 3 ? "font-normal" : ""}
                              `}
                            onClick={() => handleSubClick(submenu.label)}
                          >
                            <p
                              className="text-[14px] leading-[18px] flex-1 text-left whitespace-break-spaces"
                              dangerouslySetInnerHTML={{
                                __html: submenu.label,
                              }}
                            ></p>

                            {submenu.children && (
                              <img
                                src="/iconsidebar/Ant-Menu-Submenu-Arrow-Up.svg"
                                alt="expand"
                                className={`w-[12px] h-[12px] ml-auto mr-[12px] transition-transform duration-200 translate-y-[-1px] ${activeSubIndex === submenu.label
                                  ? "rotate-180"
                                  : ""
                                  } ${activeSubIndex === submenu.label
                                    ? /*"filter invert"*/ ""
                                    : ""
                                  }`}
                              />
                            )}
                          </div>
                          <ul className="m-0 p-0">
                            {activeSubIndex === submenu.label &&
                              renderSubmenu(submenu.children, level+1)}
                          </ul>
                        </>
                      ) : (
                        <div
                          key={subindex}
                          className={`mt-1 rounded-[10px] overflow-hidden`}
                        >
                          <Link
                            to={submenu.href || "#"}
                            onClick={() => handleLinkClick(submenu.href)}
                            className={`flex items-center w-full text-[14px] pl-4 pr-4 py-[10px] transition-all duration-200
                              ${activePath === submenu.href
                                ? "bg-[#ffffff] text-[#007A3D] "
                                : "text-gray-700 hover:bg-gray-200 hover:text-green-700"
                              }
                              ${level === 2 ? "font-medium" : level === 3 ? "font-normal" : ""}
                              `}
                          >
                            <p
                              className="text-[14px] leading-[18px] flex-1 text-left whitespace-break-spaces"
                              dangerouslySetInnerHTML={{
                                __html: submenu.label,
                              }}
                            ></p>
                          </Link>
                        </div>
                      )}
                    </>
                  )}
                </>
              ) : (
                <></>
              )}
            </li>
          );
        })}
      </>
    );
  };

  return (
    <>
      {/* Navbar */}
      <div ref={navRef}>
      <nav className="fixed top-0 left-0 w-[100vw] h-[70px] bg-white shadow-md flex justify-between items-center px-4 z-[2000]">
        <div className="flex items-center">
          <Button
            type="text"
            icon={<MenuOutlined className="text-gray-700 text-lg" />}
            onClick={() => setOpen(!open)}
            className="mr-1 md:mr-3"
          />
          <div className="flex items-center">
            <img
              src="/images/BAAC_Logo.png"
              alt="BAAC Logo"
              className="h-[36px] md:h-[45px] mx-auto lg:mx-0"
            />
            <div className="ml-[10px] hidden md:block">
              <p className="text-[#40AE49] whitespace-nowrap text-[10px] md:text-[14px] font-medium">ธนาคารเพื่อการเกษตรและสหกรณ์การเกษตร</p>
              <p className="text-[#8D8D8D] whitespace-nowrap text-[8px] md:text-[10px] font-medium">Bank for Agriculture and Agricultural Cooperatives</p>
            </div>
            {
              /*<img
                src="/images/baac-header-hover.png"
                alt="BAAC Logo"
                className="h-[50px] object-contain"
              />*/
            }
          </div>
        </div>

        <div className="flex items-center gap-[10px]">
          <div className="hidden md:block">
            <UserInfo/>
          </div>
          <NotifyButton/>
          <div className="relative flex items-center">
            <div
              onClick={() => setShowCard(!showCard)}
              className="cursor-pointer flex items-center"
            >
              <img
                src="/icons/Container.svg"
                alt="profile"
                className="w-[60px] h-[70px]"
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
        </div>
      </nav>

      {/* Sidebar */}
      <div
        className={`fixed top-[70px] left-0 w-[270px]  h-[calc(100vh-70px)] bg-white shadow-[2px_0_10px_rgba(0,0,0,0.1)] overflow-y-auto transition-all duration-300 ease-in-out z-[1030]
        ${open ? "translate-x-0" : "-translate-x-[270px]"}
        scrollbar-thin scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 scrollbar-track-transparent`}
      >
        <ul className="m-0 mt-2 p-0">
          {menuItems.map((item, index) => (
            <li key={index} className="flex flex-col ml-2 mr-2">
              {/* 🔹 เมนูหลัก */}
              {item.bypass ? (
                <>
                  {item.children ? (
                    <>
                      <div
                        className={`mt-1 flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                  ${activeIndex === index
                            ? "bg-[#009640] text-[#FFFFFF]"
                            : "text-gray-800 hover:bg-gray-200 hover:text-green-700"
                          }`}
                        onClick={() => handleClick(index)}
                      >
                        {item.icon ? (
                          <img
                            src={item.icon}
                            alt="icon"
                            className={`w-5 h-5 mr-3 ${activeIndex === index ? "filter invert" : ""
                              }`}
                          />
                        ) : (
                          <span className="w-5 h-5 mr-3 inline-block"></span>
                        )}

                        <p
                          className="text-[14px] font-semibold leading-[18px] flex-1 text-left whitespace-break-spaces"
                          dangerouslySetInnerHTML={{ __html: item.label }}
                        ></p>

                        {item.children && (
                          <img
                            src="/iconsidebar/Ant-Menu-Submenu-Arrow-Up.svg"
                            alt="expand"
                            className={`w-[12px] h-[12px] ml-auto mr-[12px] transition-transform duration-200 translate-y-[-1px] ${activeIndex === index ? "rotate-180" : ""
                              } ${activeIndex === index ? "filter invert" : ""}`}
                          />
                        )}
                      </div>
                      <ul className="m-0 p-0">
                        {item.children &&
                          activeIndex === index &&
                          renderSubmenu(item.children, 2)}
                      </ul>
                    </>
                  ) : (
                    <>
                      <Link
                        to={item.href ? item.href : ""}
                        className={`mt-1 flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                  ${activeIndex === index
                            ? "bg-[#009640] text-[#FFFFFF]"
                            : "text-gray-800 hover:bg-gray-200 hover:text-green-700"
                          }`}
                        onClick={() => handleClick(index)}
                      >
                        {item.icon ? (
                          <img
                            src={item.icon}
                            alt="icon"
                            className={`w-5 h-5 mr-3 ${activeIndex === index ? "filter invert" : ""
                              }`}
                          />
                        ) : (
                          <span className="w-5 h-5 mr-3 inline-block"></span>
                        )}

                        <p
                          className="text-[14px] font-semibold leading-[18px] flex-1 text-left whitespace-break-spaces"
                          dangerouslySetInnerHTML={{ __html: item.label }}
                        ></p>
                      </Link>
                    </>
                  )}
                </>
              ) : item.accessCategoryId ? (
                <>
                  {item.accessCategoryId.some(subCat=>(accessCat.includes(subCat))) && (
                    <>
                      {item.children ? (
                        <>
                          <div
                            className={`mt-1 flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                  ${activeIndex === index
                                ? "bg-[#009640] text-[#FFFFFF]"
                                : "text-gray-800 hover:bg-gray-200 hover:text-green-700"
                              }`}
                            onClick={() => handleClick(index)}
                          >
                            {item.icon ? (
                              <img
                                src={item.icon}
                                alt="icon"
                                className={`w-5 h-5 mr-3 ${activeIndex === index ? "filter invert" : ""
                                  }`}
                              />
                            ) : (
                              <span className="w-5 h-5 mr-3 inline-block"></span>
                            )}

                            <p
                              className="text-[14px] font-semibold leading-[18px] flex-1 text-left whitespace-break-spaces"
                              dangerouslySetInnerHTML={{ __html: item.label }}
                            ></p>

                            {item.children && (
                              <img
                                src="/iconsidebar/Ant-Menu-Submenu-Arrow-Up.svg"
                                alt="expand"
                                className={`w-[12px] h-[12px] ml-auto mr-[12px] transition-transform duration-200 translate-y-[-1px] ${activeIndex === index ? "rotate-180" : ""
                                  } ${activeIndex === index ? "filter invert" : ""
                                  }`}
                              />
                            )}
                          </div>
                          <ul className="m-0 p-0">
                            {item.children &&
                              activeIndex === index &&
                              renderSubmenu(item.children, 2)}
                          </ul>
                        </>
                      ) : (
                        <>
                          <Link
                            to={item.href ? item.href : ""}
                            className={`mt-1 flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                  ${activeIndex === index
                                ? "bg-[#009640] text-[#FFFFFF]"
                                : "text-gray-800 hover:bg-gray-200 hover:text-green-700"
                              }`}
                            onClick={() => handleClick(index)}
                          >
                            {item.icon ? (
                              <img
                                src={item.icon}
                                alt="icon"
                                className={`w-5 h-5 mr-3 ${activeIndex === index ? "filter invert" : ""
                                  }`}
                              />
                            ) : (
                              <span className="w-5 h-5 mr-3 inline-block"></span>
                            )}

                            <p
                              className="text-[14px] font-semibold leading-[18px] flex-1 text-left whitespace-break-spaces"
                              dangerouslySetInnerHTML={{ __html: item.label }}
                            ></p>
                          </Link>
                        </>
                      )}
                    </>
                  )}
                </>
              ) : item.accessItemId ? (
                <>
                  {item.accessItemId.some(subItem=>(accessItem.includes(subItem))) && (
                    <>
                      {item.children ? (
                        <>
                          <div
                            className={`mt-1 flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                  ${activeIndex === index
                                ? "bg-[#009640] text-[#FFFFFF]"
                                : "text-gray-800 hover:bg-gray-200 hover:text-green-700"
                              }`}
                            onClick={() => handleClick(index)}
                          >
                            {item.icon ? (
                              <img
                                src={item.icon}
                                alt="icon"
                                className={`w-5 h-5 mr-3 ${activeIndex === index ? "filter invert" : ""
                                  }`}
                              />
                            ) : (
                              <span className="w-5 h-5 mr-3 inline-block"></span>
                            )}

                            <p
                              className="text-[14px] font-semibold leading-[18px] flex-1 text-left whitespace-break-spaces"
                              dangerouslySetInnerHTML={{ __html: item.label }}
                            ></p>

                            {item.children && (
                              <img
                                src="/iconsidebar/Ant-Menu-Submenu-Arrow-Up.svg"
                                alt="expand"
                                className={`w-[12px] h-[12px] ml-auto mr-[12px] transition-transform duration-200 translate-y-[-1px] ${activeIndex === index ? "rotate-180" : ""
                                  } ${activeIndex === index ? "filter invert" : ""
                                  }`}
                              />
                            )}
                          </div>
                          <ul className="m-0 p-0">
                            {item.children &&
                              activeIndex === index &&
                              renderSubmenu(item.children, 2)}
                          </ul>
                        </>
                      ) : (
                        <>
                          <Link
                            to={item.href ? item.href : ""}
                            className={`mt-1 flex rounded-[10px] overflow-hidden items-center gap-[8px] pl-4 pr-4 py-[10px] text-[14px] cursor-pointer transition-all duration-200 
                  ${activeIndex === index
                                ? "bg-[#009640] text-[#FFFFFF]"
                                : "text-gray-800 hover:bg-gray-200 hover:text-green-700"
                              }`}
                            onClick={() => handleClick(index)}
                          >
                            {item.icon ? (
                              <img
                                src={item.icon}
                                alt="icon"
                                className={`w-5 h-5 mr-3 ${activeIndex === index ? "filter invert" : ""
                                  }`}
                              />
                            ) : (
                              <span className="w-5 h-5 mr-3 inline-block"></span>
                            )}

                            <p
                              className="text-[14px] font-semibold leading-[18px] flex-1 text-left whitespace-break-spaces"
                              dangerouslySetInnerHTML={{ __html: item.label }}
                            ></p>
                          </Link>
                        </>
                      )}
                    </>
                  )}
                </>
              ) : (
                <></>
              )}
            </li>
          ))}
        </ul>
      </div>
      </div>
    </>
  );
};

export default Sidebar;
