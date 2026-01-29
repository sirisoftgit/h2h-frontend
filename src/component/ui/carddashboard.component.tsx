// import { CardDashboardProps } from "../../model/request-form/dashboard.model";

// const CardDashboard: React.FC<CardDashboardProps> = ({
//     title,
//     value = 0,
//     icon,
//     /*fromColor,
//     toColor,*/
//     active = false,
//     onClick,
//     activeBgColor = "#F2F2F2",
//     inactiveBgColor = "#F2F2F2",
//     activeBorderColor = "#F2F2F2",
//     inactiveBorderColor = "#F2F2F2",
//     inactiveTextColor = "#000000",
// }) => {
//     /*const bgColor = active
//         ? `linear-gradient(to right, ${fromColor}, ${toColor})`
//         : inactiveBgColor;*/

//     const textColor = active ? "#000000" : inactiveTextColor;

//     return (
//         <div
//             onClick={onClick}
//             className="w-full h-[110px] rounded-[16px] cursor-pointer transition-all duration-300 shadow-md"
//             style={{
//                 background: active?activeBgColor :inactiveBgColor,
//                 border: `5px solid ${active? activeBorderColor : inactiveBorderColor}`,
//             }}
//         >
//             <div className="w-full h-full rounded-[16px] p-4">
//                 <div className="flex justify-between items-center h-full">
//                     <div className="flex flex-col justify-between h-full">
//                         <p style={{ color: textColor }} className="text-[14px] lg:text-[14px] xl:text-[16px] font-normal">
//                             {title}
//                         </p>
//                         <h2 style={{ color: textColor }} className="text-[32px] lg:text-[34px] xl:text-[40px] font-bold">
//                             {value.toLocaleString()}
//                         </h2>
//                     </div>
//                     <img
//                         src={icon}
//                         className="w-[40px] h-[40px]"
//                         style={{
//                             opacity: 1,
//                             filter: "none",
//                         }}
//                     />
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default CardDashboard;

import { CardDashboardProps } from "../../model/request-form/dashboard.model";

const CardDashboard: React.FC<CardDashboardProps> = ({
    title,
    value = 0,
    icon,
    active = false,
    onClick,
    activeBgColor = "#F2F2F2",
    inactiveBgColor = "#F2F2F2",
    activeBorderColor = "#F2F2F2",
    inactiveBorderColor = "#F2F2F2",
    inactiveTextColor = "#000000",
}) => {
    const textColor = active ? "#000000" : inactiveTextColor;

    return (
        <button
            type="button"
            onClick={onClick}
            className="w-full h-[110px] rounded-[16px] cursor-pointer transition-all duration-300 shadow-md text-left"
            style={{
                background: active ? activeBgColor : inactiveBgColor,
                border: `5px solid ${active ? activeBorderColor : inactiveBorderColor}`,
            }}
        >
            <div className="w-full h-full rounded-[16px] p-4">
                <div className="flex justify-between items-center h-full">
                    <div className="flex flex-col justify-between h-full">
                        <p style={{ color: textColor }} className="text-[14px] lg:text-[14px] xl:text-[16px] font-normal">
                            {title}
                        </p>
                        <h2 style={{ color: textColor }} className="text-[32px] lg:text-[34px] xl:text-[40px] font-bold">
                            {value.toLocaleString()}
                        </h2>
                    </div>

                    <img
                        src={icon}
                        alt=""            // หรือใส่ alt={title} ถ้ารูปสื่อความหมาย
                        aria-hidden="true"
                        className="w-[40px] h-[40px]"
                        style={{ opacity: 1, filter: "none" }}
                    />
                </div>
            </div>
        </button>
    );
};

export default CardDashboard;
