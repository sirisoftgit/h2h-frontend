import { useEffect, useRef, useState } from "react";
import { Button } from "./button.component";

const NotifyButton: React.FC = () => {

    const [showNotify, setShowNotify] = useState(false);
    const notifyRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notifyRef.current && !notifyRef.current.contains(event.target as Node) && toggleRef.current && !toggleRef.current.contains(event.target as Node)) {
                setShowNotify(false);
            }
        };

        if (showNotify) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showNotify]);

    return (<div className="mr-1 w-[40px] h-[40px]">
        <div className="relative w-full h-full">
            <div className="hover:bg-[#F5F5F5] rounded-full w-full h-full flex items-center justify-center cursor-pointer" onClick={() => {
                setShowNotify(!showNotify)
            }}
                ref={toggleRef}>
                <img
                    src="/iconsidebar/notify.svg"
                    alt="notify"
                    className="w-[24px] h-[24px] "

                />
            </div>
            <div className="absolute top-0 right-0 translate-y-[-50%] translate-x-[60%] rounded-full bg-[#F25555] h-[20px] w-[24px]">
                <div className="flex items-center h-full">
                    <p className="text-[#191515] text-center text-[12px] w-full">99</p>
                </div>
            </div>

            {showNotify && (
                <div
                    ref={notifyRef}
                    className="absolute top-[40px] right-0 z-[1000] scale-90 origin-top-right"
                >
                    <div className="w-[440px] max-w-[90vw] min-h-[20px] rounded-[8px] overflow-hidden bg-[#ffffff] p-[0rem] shadow-md">
                        <div className="bg-[#009640] min-h-[20px] w-full">
                            <p className="whitespace-nowrap text-[#ffffff] text-[16px] font-bold py-[0.5rem] px-[1rem]">การแจ้งเตือนรายการหลักประกัน</p>
                        </div>
                        <div>

                        </div>
                        <div className="w-full min-h-[20px] flex justify-center py-[0.3rem]">
                            <div className="w-[104px] h-[36px]">
                                <Button
                                text="อ่านทั้งหมด"
                                outline
                                onClick={()=>{}}
                            />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    </div>)
}

export default NotifyButton;