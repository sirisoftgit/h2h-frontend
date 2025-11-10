import React from "react";
import { IconButton } from "./button.component"
import { Link } from "react-router";


interface FooterProps {
  className?: string;
  children?: React.ReactNode;
  variant?:"full" | "bar";
}

const Footer: React.FC<FooterProps> = ({ className = "", variant = "full" }) => {
  const socialLinks = [
    { name: "Facebook", href: "https://www.facebook.com/baac" },
    { name: "line", href: "https://line.me/R/ti/p/@baac" },
    { name: "Youtube", href: "https://www.youtube.com/baac" },
    { name: "TikTok", href: "https://www.tiktok.com/@baac" },
    { name: "Instragram", href: "https://www.instagram.com/baac" },
    { name: "X", href: "https://twitter.com/baac" },
    { name: "rss 1", href: "#" },
  ];
    if (variant === "bar") {
    return (
      <footer
        className={`w-full bg-[#047857] text-white flex items-center justify-center text-center text-[14px] font-light h-[40px] ${className}`}
      >
        <small>© All Rights Reserved. BAAC Version 1.0.0</small>
      </footer>
    );
  }

  return (
    <footer 
    className= {`w-full  bg-[#047857] text-white pt-4  flex items-center justify-center font-light${className}`}>
      <div className="max-w-[1400px] mx-auto px-5">
        {/* ส่วนบน */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
          {/* โลโก้ */}
          <div className="text-center lg:mr-4">
            <img
              src="/images/BAAC_Logo.svg 1.png"
              alt="BAAC Logo"
              className="h-[60px] mx-auto lg:mx-0"
            />
          </div>

          {/* ช่องทางการติดต่อ */}
          <div className="lg:mr-[150px]">
            <h6 className="text-[16px] font-semibold mb-2 justify-center lg:justify-start flex">
              ช่องทางการติดต่อ
            </h6>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
              <div>
                <p className="text-[12px] tracking-[0.25px] whitespace-nowrap mb-2 justify-center lg:justify-start flex">
                  ธนาคารเพื่อการเกษตรและสหกรณ์การเกษตร (ธ.ก.ส.)
                </p>
                <p className="text-[12px] tracking-[0.25px] whitespace-nowrap mb-1 flex justify-center lg:justify-start">
                  ที่อยู่ : เลขที่ 2346 ถนนพหลโยธิน แขวงเสนานิคม เขตจตุจักร
                </p>
                <p className="text-[12px] tracking-[0.25px] whitespace-nowrap mb-1 flex justify-center lg:justify-start ">
                  กรุงเทพฯ 10900
                </p>
              </div>

              <div className="pl-[80px]">
                <p className="text-[12px]  whitespace-nowrap mb-2  justify-center lg:justify-start flex">
                  โทรศัพท์ : 0-2555-0555
                </p>
                <p className="text-[12px] tracking-[0.25px] whitespace-nowrap  mb-2 justify-center lg:justify-start flex">
                  โทรสาร : 0-2558-6341
                </p>
                <p className="text-[12px] tracking-[0.25px] whitespace-nowrap mb-2 justify-center lg:justify-start flex">
                  E-mail : contact@baac.or.th
                </p>
              </div>
            </div>
          </div>

          <div className="mt-[27px] flex-auto ml-[10px] mr-[80px]">
            <h6 className="text-[12.3px] font-normal leading-[18px] mb-3 justify-center lg:justify-start flex">
              สื่อสังคมออนไลน์
            </h6>

            <div className="flex items-center justify-start gap-3 flex-nowrap">
              {socialLinks.map((item, index) => (
                <Link
                  key={index}
                  to={item.href}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-[#2e2e2e] text-white transition-transform duration-300 hover:scale-110"
                >
                  <IconButton iconName={item.name} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <hr className="border-t border-white/60 my-3" />

        {/* ข้อความลิขสิทธิ์ */}
        <div className="text-center pb-3 text-[14px] font-light">
          <small>© All Rights Reserved. BAAC Version 1.0.0</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
