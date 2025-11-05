import React from "react";
import { Card } from "antd";
import type { CardcompoProps } from "../../model/components.model.ts/card.model";

const Cardcompo: React.FC<CardcompoProps> = ({
  title,
  value = 0,
  icon,
  fromColor = "#3b82f6",
  toColor = "#6366f1",
  active = false,
  onClick,
  inactiveBgColor = "#f5f5f5",
  inactiveTextColor = "#4b5563",
}) => {
  const bgColor = active
    ? `linear-gradient(to right, ${fromColor}, ${toColor})`
    : inactiveBgColor;

  const titleColor = active ? "#ffffff" : "#000000";
  const valueColor = active ? "#ffffff" : inactiveTextColor;
  return (
    <div
      className="w-[260px] h-[110px] rounded-[12px] overflow-hidden cursor-pointer"
      onClick={onClick}
    >
      <Card
        className="!h-full !w-full !rounded-[12px] flex flex-col justify-center shadow-lg border-none transition-all duration-300"
        style={{
          background: bgColor,
        }}
      >
        <div className="flex justify-between items-end w-full">
   
          <div className="flex flex-col items-start gap-3">
            <p
              className="text-sm text-black opacity-90"
              style={{ color: titleColor }}
            >
              {title}
            </p>
    
            <h2 className="text-3xl font-bold" style={{ color: valueColor }}>
              {Number(value || 0).toLocaleString("th-TH")}
            </h2>
          </div>

          {typeof icon === "string" ? (
            <img
              src={icon}
              alt="icon"
              className="w-10 h-10 opacity-90"
              style={{ filter: active ? "none" : "brightness(0) invert(0.3)" }}
            />
          ) : (
            icon && <div className="text-4xl opacity-90">{icon}</div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Cardcompo;


// _______________How to use example_______________

  // const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // const cards = [
  //   {
  //     title: "รายการทั้งหมด",
  //     value: 6500,
  //     icon: "/icons/list-all.svg",
  //     fromColor: "#7645FF",
  //     toColor: "#7645FF",
  //     inactiveBgColor: "#fff",
  //     inactiveTextColor: "#000000ff",
  //   },
  //   {
  //     title: "รอดำเนินการ",
  //     value: 3000,
  //     icon: "/icons/clock.svg",
  //     fromColor: "#7645FF",
  //     toColor: "#7645FF",
  //     inactiveBgColor: "#fff",
  //     inactiveTextColor: "#0c0b0bff",
  //   },
  // ];

  // __________________in return use like this__________________
  // {cards.map((card, index) => (
  //         <Cardcompo
  //           key={index}
  //           {...card}
  //           active={activeIndex === index}
  //           onClick={() => setActiveIndex(activeIndex === index ? null : index)}
  //         />
  //       ))}
