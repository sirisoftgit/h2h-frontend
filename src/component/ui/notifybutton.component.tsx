import { useEffect, useRef, useState } from "react";
import { Button } from "./button.component";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import UserNotificationService from "../../service/notificationforuser.service";
import { useToast } from "./toastnotify.component";

const NotifyButton: React.FC = () => {

    const [showNotify, setShowNotify] = useState(false);
    const [showLoadNotify, setShowLoadNotify] = useState(false);
    const [firstLoad, setFirstLoad] = useState(true);
    const [unreadCount, setUnreadCount] = useState(1);
    const [currentNotify, setCurrentNotify] = useState<any>([])

    const notifyRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    const debounceRef = useRef<number | null>(null);

    const {error} = useToast()

    useEffect(() => {
        if (firstLoad) {
            setFirstLoad(false)
            setShowLoadNotify(true);
            UserNotificationService.getNotificationForUser().then(res=>{
                console.log(res)
            }).catch(()=>{
                error({title:"เกิดข้อผิดพลาดขณะโหลดข้อมูลการแจ้งเตือน"})
            })
            setTimeout(() => {

                setShowLoadNotify(false);
            }, 1000);
        }

        const handleClickOutside = (event: MouseEvent) => {
            if (notifyRef.current && !notifyRef.current.contains(event.target as Node) && toggleRef.current && !toggleRef.current.contains(event.target as Node)) {
                setShowNotify(false);
                setTimeout(()=>{
                    setFirstLoad(true)
                },100)
            }
        };

        const handleScroll = () => {
            const el = listRef.current;
            if (!el) return;

            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }

            debounceRef.current = window.setTimeout(() => {
                const isBottom =
                    el.scrollTop + el.clientHeight >= el.scrollHeight - 5;

                if (isBottom && !showLoadNotify) {
                    console.log("scroll stopped at bottom → load more notify");

                    setShowLoadNotify(true);
                    setTimeout(() => {
                        setShowLoadNotify(false);
                    }, 1000);
                }
            }, 500);
        };

        if (showNotify) {
            document.addEventListener("mousedown", handleClickOutside);
            listRef.current?.addEventListener("scroll", handleScroll);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            listRef.current?.removeEventListener("scroll", handleScroll);

            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
                debounceRef.current = null;
            }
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
            {unreadCount > 0 &&<div className="absolute top-0 right-0 translate-x-[20%] rounded-full bg-[#F25555] h-[20px] w-[24px]">
                <div className="flex items-center h-full">
                    <p className="text-center text-[12px] w-full text-[#ffffff]">{unreadCount}</p>
                </div>
            </div>}

            {showNotify && (
                <div
                    ref={notifyRef}
                    className={"absolute top-[40px] right-0 z-[1000] scale-90 origin-top-right"}
                >
                    <div className="w-[440px] max-w-[90vw] min-h-[20px] rounded-[8px] overflow-hidden bg-[#ffffff] p-[0rem] shadow-md">
                        <div className="bg-[#009640] min-h-[20px] w-full">
                            <p className="whitespace-nowrap text-[#ffffff] text-[16px] font-bold py-[0.5rem] px-[1rem]">การแจ้งเตือนรายการหลักประกัน</p>
                        </div>
                        <div className="w-full relative overflow-hidden">
                            <div ref={listRef} id="notify-list-area" className="hide-scrollbar max-h-[min(60vh,600px)] overflow-y-scroll ">
                                <div className="grid grid-cols-1">
                                    <div className={`${true ? "bg-[#DBFFEB]" : "bg-[#FFFFFF]"} p-[1rem] flex gap-[0.5rem]`}>
                                        <img
                                            src={"/icons/close-circle-fill.svg"}
                                            alt={"close-circle-fill"}
                                            className="w-[42px] h-[42px] translate-y-[0%]"
                                        />
                                        <div>
                                            <p className="font-bold text-[#FF383C] text-[14px]">แจ้งไม่อนุมัติคำขอจาก RM2</p>
                                            <textarea 
                                            className="text-[14px]" 
                                            disabled 
                                            value={"sdfdfdfdf\nddfdfdfdfdf"}
                                            style={{resize:"none",background:"transparent"}}
                                            
                                            ></textarea>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {showLoadNotify && <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#3939393e] w-screen h-screen">
                                <div className="w-full h-full flex items-center justify-center gap-4">
                                    <Spin indicator={<LoadingOutlined style={{ fontSize: 48, color: "#ffffff" }} spin />} />
                                    <p className="m-0 text-[#ffffff] font-bold">กำลังโหลด</p>
                                </div>
                            </div>}
                        </div>
                        <div className="w-full min-h-[20px] flex justify-center py-[0.3rem]">
                            <div className="w-[104px] h-[36px]">
                                <Button
                                    text="อ่านทั้งหมด"
                                    outline
                                    onClick={() => { }}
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