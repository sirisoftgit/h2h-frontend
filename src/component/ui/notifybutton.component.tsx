import { useEffect, useRef, useState } from "react";
import { Button } from "./button.component";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import UserNotificationService from "../../service/notificationforuser.service";
import { useToast } from "./toastnotify.component";
import { IUserNotify } from "../../model/usernotify.model";
import { useNavigate } from "react-router-dom";
import { url } from "inspector";
import { INPUT_CONTROL } from "../../const/requestform.const";
import { useAuth } from "../../auth/authcontext";
import DateService from "../../service/date.service";

const NotifyButton: React.FC = () => {

    const [showNotify, setShowNotify] = useState(false);
    const [showLoadNotify, setShowLoadNotify] = useState(false);
    //const [firstLoad, setFirstLoad] = useState(true);
    const [initLoad, setInitLoad] = useState(true);
    const [unreadCount, setUnreadCount] = useState(0);
    const [currentNotify, setCurrentNotify] = useState<IUserNotify[]>([])
    const [notiOpen, setNotiOpen] = useState(false);

    const notifyRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    const debounceRef = useRef<number | null>(null);
    const { currentUserData } = useAuth();

    const { error } = useToast()

    const notifyListRef = useRef<IUserNotify[]>([]);
    const loadingRef = useRef(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (initLoad) {
            setInitLoad(false)
            UserNotificationService.getUnReadCount().then(res => {
                setUnreadCount(res)
            })
        }

        const handleClickOutside = (event: MouseEvent) => {
            if (notifyRef.current && !notifyRef.current.contains(event.target as Node) && toggleRef.current && !toggleRef.current.contains(event.target as Node)) {
                setShowNotify(false);
                setTimeout(() => {
                    //setFirstLoad(true)
                }, 100)
            }
        };

        const handleScroll = () => {
            const el = listRef.current;
            if (!el || loadingRef.current) return;

            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }

            debounceRef.current = window.setTimeout(() => {
                const isBottom =
                    el.scrollTop + el.clientHeight >= el.scrollHeight - 5;

                if (!isBottom) return;

                const list = notifyListRef.current;
                if (list.length === 0) return;

                const lastId = list[list.length - 1].notificationId;
                loadNextNotification(lastId);
            }, 300);
        };

        if (showNotify) {
            document.addEventListener("mousedown", handleClickOutside);
            listRef.current?.addEventListener("scroll", handleScroll);

            //setFirstLoad(false)
            setShowLoadNotify(true);
            UserNotificationService.getNotificationForUser().then(res => {
                setCurrentNotify(res)
                setShowLoadNotify(false);
            }).catch(() => {
                error({ title: "เกิดข้อผิดพลาดขณะโหลดข้อมูลการแจ้งเตือน" })
                setShowLoadNotify(false);
            })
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

    useEffect(() => {
        notifyListRef.current = currentNotify;
    }, [currentNotify]);

    useEffect(() => {
        loadingRef.current = showLoadNotify;
    }, [showLoadNotify]);

    const loadNextNotification = (lastId: number) => {
        if (showLoadNotify) return;

        setShowLoadNotify(true);

        UserNotificationService
            .getNotificationForUser(lastId)
            .then(res => {
                if (res.length === 0) return;
                setCurrentNotify(prev => [...prev, ...res]);
            })
            .catch(() => {
                error({ title: "เกิดข้อผิดพลาดขณะโหลดข้อมูลการแจ้งเตือน" });
            })
            .finally(() => {
                setShowLoadNotify(false);
            });
    };

    const handleSetRead = (noti: IUserNotify) => {
        if (noti.isRead) return;
        setCurrentNotify(prev =>
            prev.map(item =>
                item.notificationId === noti.notificationId
                    ? { ...item, isRead: true }
                    : item
            )
        );
        setUnreadCount(prev => Math.max(prev - 1, 0));
    }

    const handleReadAll = () => {
        setCurrentNotify(prev =>
            prev.map(item => { return { ...item, isRead: true } })
        );
        setUnreadCount(0);
        UserNotificationService.markAsReadAll().then(res => { }).catch(() => { });
    }

    const iconClassMap: Record<string, string> = {
        "close-circle-fill": "text-[#FF383C]",
        "user-unfollow-fill": "text-[#FF383C]",

        "user-follow-fill": "text-[#34C759]",
        "checkbox-circle-fill": "text-[#34C759]",

        "draft-fill": "text-[#0088FF]",

        "file-list-3-fill": "text-[#FFCC00]",
    };


    console.log("current", currentNotify.length)

    return (<div className="mr-1 w-[40px] h-[40px]">
        <div className="relative w-full h-full">
            <div
                role="button"
                tabIndex={0}
                className="hover:bg-[#F5F5F5] rounded-full w-full h-full flex items-center justify-center cursor-pointer"
                onClick={() => {
                    setShowNotify(!showNotify)
                }}
                ref={toggleRef}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setShowNotify((v) => !v);
                    }
                }}>
                <img
                    src="/iconsidebar/notify.svg"
                    alt="notify"
                    className="w-[24px] h-[24px] "
                />
            </div>
            {unreadCount > 0 && <div className="absolute top-0 right-0 translate-x-[20%] rounded-full bg-[#F25555] h-[20px] w-[24px]">
                <div className="flex items-center h-full">
                    <p className="text-center text-[12px] w-full text-[#ffffff]">{unreadCount}</p>
                </div>
            </div>}

            {showNotify && (
                <div
                    ref={notifyRef}
                    className={"absolute top-[40px] right-0 translate-x-[20%] max-w-[90vw] sm:translate-x-[10%] md:translate-x-[0%] z-[1000]"}
                >
                    <div className="w-[440px] max-w-[90vw] min-h-[20px] rounded-[8px] overflow-hidden bg-[#ffffff] p-[0rem] shadow-md">
                        <div className="bg-[#009640] min-h-[20px] w-full">
                            <p className="whitespace-nowrap text-[#ffffff] text-[16px] font-bold py-[0.5rem] px-[1rem]">การแจ้งเตือนรายการหลักประกัน</p>
                        </div>
                        <div className="w-full relative overflow-hidden">
                            <div ref={listRef} id="notify-list-area" className="hide-scrollbar max-h-[min(60vh,600px)] overflow-y-scroll ">
                                <div className="grid grid-cols-1">
                                    {currentNotify.map((noti, index) => {
                                        return <button
                                            key={index}
                                            type="button"
                                            className={`${!noti.isRead ? "bg-[#DBFFEB]" : "bg-[#FFFFFF]"} p-[1rem] flex gap-[0.5rem] w-full text-left border-b border-[#E2E8F0] hover:bg-[#F5F5F5]`}
                                            onClick={() => {
                                                setShowNotify(false);
                                                handleSetRead(noti);
                                                UserNotificationService.markAsRead([noti.notificationId]).catch(() => { });

                                                const suffix =
                                                    noti.transactionRequestForm.requestType === "change"
                                                        ? "-change"
                                                        : noti.transactionRequestForm.requestType === "cancel"
                                                            ? "-cancel"
                                                            : "";

                                                const id = noti.transactionRequestForm.requestFormId;

                                                if (
                                                    noti.transactionRequestForm.assignedMaker === currentUserData.employeeId ||
                                                    noti.transactionRequestForm.assignedChecker === currentUserData.employeeId
                                                ) {
                                                    navigate(`/maker-checker-task/insuranceregistration${suffix}/${id}`);
                                                } else if (
                                                    noti.transactionRequestForm.assignedRm1 === currentUserData.employeeId ||
                                                    noti.transactionRequestForm.assignedRm2 === currentUserData.employeeId
                                                ) {
                                                    navigate(`/request-form/insuranceregistration${suffix}/${id}`);
                                                }
                                            }}
                                        >
                                            <img
                                                src={"/icons/" + noti.inAppNotification.iconPath + ".svg"}
                                                alt={noti.inAppNotification.iconPath}
                                                className="w-[42px] h-[42px] translate-y-[0%]"
                                            />
                                            <div className="flex-1 min-w-0 ">
                                                <p
                                                    className={`font-bold text-[14px] ${iconClassMap[noti.inAppNotification.iconPath] ?? "text-black"
                                                        }`}
                                                >
                                                    {noti.inAppNotification.inAppNotificationName}
                                                </p>
                                                <div className="text-[14px] w-full whitespace-pre-wrap break-words text-[#343A40]">
                                                    {noti.message}
                                                </div>

                                                <p className="font-bold text-[10.5px] text-right">{DateService.datetime(noti.notificationDate)}</p>

                                            </div>
                                        </button>
                                    })}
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
                                    onClick={handleReadAll}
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