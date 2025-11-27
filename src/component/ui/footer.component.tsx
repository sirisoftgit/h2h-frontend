import React from "react";
import { IconButton } from "./button.component";
import { Link } from "react-router";

interface IFooterProps {
  className?: string;
  children?: React.ReactNode;
  variant?: "full" | "bar";
}

const Footer: React.FC<IFooterProps> = ({
  className = "",
  variant = "full",
}) => {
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
        className={`w-full bg-[#047857] text-white flex items-center justify-center text-center text-[14px] font-light h-[40px] sm:h-[50px] ${className}`}
      >
        <small>© All Rights Reserved. BAAC Version 1.0.0</small>
      </footer>
    );
  }

  return (
    <footer
      className={`w-full bg-[#047857] text-white pt-6 flex items-center justify-center font-light ${className}`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        {/* ส่วนบน */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-center lg:items-start lg:justify-between gap-8 text-center lg:text-left">
          {/* โลโก้ */}
          <div className="w-full min-w-[60px] lg:w-auto flex justify-center lg:justify-start mb-4 lg:mb-0">
            <img
              src="/images/BAAC_Logo.png"
              alt="BAAC Logo"
              className="h-[60px] mx-auto lg:mx-0"
            />
          </div>

          {/* ช่องทางการติดต่อ */}
          <div className="flex flex-col items-center text-center w-full lg:items-start lg:text-left lg:w-auto">
            <h6 className="text-[16px] font-semibold mb-2">ช่องทางการติดต่อ</h6>

            <div className="flex flex-col md:grid md:grid-cols-2 gap-4">
              {/* ข้อมูลธนาคาร */}
              <p className="text-[12px] tracking-[0.25px] mb-2 leading-relaxed">
                ธนาคารเพื่อการเกษตรและสหกรณ์การเกษตร (ธ.ก.ส.)
                <br />
                ที่อยู่ : เลขที่ 2346 ถนนพหลโยธิน แขวงเสนานิคม เขตจตุจักร
                <br />
                กรุงเทพฯ 10900
              </p>

              {/* เบอร์โทรและอีเมล */}
              <p className="text-[12px] mb-2 leading-relaxed">
                โทรศัพท์ : 0-2555-0555
                <br />
                โทรสาร : 0-2558-6341
                <br />
                E-mail : contact@baac.or.th
              </p>
            </div>
          </div>

          {/* สื่อสังคมออนไลน์ */}
          <div className="w-full lg:w-auto flex flex-col justify-center items-center lg:justify-start lg:items-start">
            <h6 className="text-[12.3px] font-normal mb-3">สื่อสังคมออนไลน์</h6>

            <div className="flex items-center gap-3 flex-wrap justify-center lg:justify-start">
              {socialLinks.map((item, index) => (
                <Link
                  key={index}
                  to={item.href}
                  className="aspect-square w-10 flex items-center justify-center rounded-full bg-[#2e2e2e] text-white transition-transform duration-300 hover:scale-110"
                >
                  <IconButton iconName={item.name} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* เส้นคั่น */}
        <hr className="border-t border-white/60 my-4" />

        {/* ลิขสิทธิ์ */}
        <div className="text-center pb-3 text-[14px] font-light">
          <small>© All Rights Reserved. BAAC Version 1.0.0</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
