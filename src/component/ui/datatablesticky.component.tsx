import { ConfigProvider, Select, Switch } from "antd";
import { useRef, useState } from "react";
import { Button } from "./button.component";
import { Link } from "react-router-dom";
import TooltipCustom from "./tooltipcustom.component";
import { COLORS } from "../../const/color.const";
import TruncatedTextWithTooltip from "./truncate.component";
import DateService from "../../service/date.service";
import { Empty } from "antd";

export interface IColumn<T> {
    header: string;
    key: keyof T | string;
    class?: string;
    render?: (row: T, index: number) => React.ReactNode;
    type?: "date" | "datetime" | "time" | "text" | "number" | "currency";
    sort?: boolean;
    truncate?: boolean;
    width?: string
}

interface IRedirectOption<T> {
    path: string;
    key?: keyof T | string;
    queryParam?: (keyof T | string)[];
}

interface IDataTableProps<T> {
    data: T[];
    columns: IColumn<T>[];

    showHeader?: boolean
    showAction?: boolean;

    showView?: boolean;
    viewMode?: "function" | "redirect";
    viewRedirectTo?: IRedirectOption<T>;
    viewFunction?: (data: T, index: number) => void;
    textView?: string;

    showEdit?: boolean;
    editMode?: "function" | "redirect";
    editRedirectTo?: IRedirectOption<T>;
    editFunction?: (data: T, index: number) => void;
    editView?: string;

    showDelete?: boolean;
    deleteMode?: "function" | "redirect";
    deleteRedirectTo?: IRedirectOption<T>;
    deleteFunction?: (data: T, index: number) => void;
    deleteView?: string;

    showAdd?: boolean;
    addMode?: "function" | "redirect";
    addRedirectTo?: IRedirectOption<T>;
    addFunction?: () => void;
    addView?: string;

    showToggle?: boolean;
    toggleFunction?: (data: T, index: number, checked: boolean) => void;
    toggleKey?: string;

    showPagging?: boolean;
    showNo?: boolean;
    page?: number;
    itemsPerPage?: number;

    header?: string;
    addButtonText?: string;

    onSort?: (sortKey: keyof T | string, sortMode: "asc" | "desc" | null) => void;
    onPageChange?: (newPage: number) => void;
    onSizeChange?: (newSize: number) => void;

    totalItem?: number;
    totalPage?: number;

    customButton?: React.ReactNode;
    customExtendHeader?: React.ReactNode;
    customTHead?: React.ReactNode;
    textSize?: string
    showEmpty?: boolean
}

export default function DataTableSticky<
    T extends { id?: number | string;[key: string]: any }
>({
    data,
    columns,
    showHeader = true,
    showAction = false,

    showView = false,
    viewMode = "function",
    viewRedirectTo,
    viewFunction = () => { },

    showEdit = false,
    editMode = "function",
    editRedirectTo,
    editFunction = () => { },

    showDelete = false,
    deleteMode = "function",
    deleteRedirectTo,
    deleteFunction = () => { },

    showAdd = false,
    addMode = "function",
    addRedirectTo,
    addFunction = () => { },

    showToggle = false,
    toggleFunction = () => { },
    toggleKey = "isActive",


    showPagging = true,
    showNo = true,

    header = "ตารางข้อมูล",
    addButtonText = "เพิ่ม",

    onSort = () => { },
    onPageChange = () => { },
    onSizeChange = () => { },
    totalItem = 0,
    totalPage = 0,
    page = 1,
    itemsPerPage = 20,

    customButton = <></>,
    customExtendHeader = <></>,
    customTHead = undefined,
    textSize = "text-[16px]",
    showEmpty = true
}: IDataTableProps<T>) {
    const indexOfLastItem = page * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

    const [sortKey, setSortKey] = useState<keyof T | string | null>(null);
    const [sortMode, setSortMode] = useState<"asc" | "desc" | null>(null);

    const tableTopRef = useRef<HTMLDivElement>(null);

    const createURL = (rowIndex: number, urlOption?: IRedirectOption<T>) => {
        if (!urlOption) return "#";
        let url = urlOption.path.replace(/\/+$/, "");

        if (urlOption.key) {
            const key = String(urlOption.key);
            url += "/" + encodeURIComponent(data[rowIndex][key]);
        }

        if (urlOption.queryParam && urlOption.queryParam.length > 0) {
            const queryString = urlOption.queryParam
                .map((param) => {
                    const key = String(param);
                    return `${key}=${encodeURIComponent(data[rowIndex][key])}`;
                })
                .join("&");
            url += "?" + queryString;
        }

        return url;
    };

    const scrollToTableTop = () => {
        tableTopRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
        setTimeout(() => {
            window.scrollBy({ top: -60, left: 0, behavior: "smooth" });
        }, 0);
    };

    const handlePageChange = (newPage: number) => {
        onPageChange(newPage);
        scrollToTableTop();
    };

    const handleSizeChange = (newSize: number) => {
        onSizeChange(newSize);
        scrollToTableTop();
    };

    const handleSortChange = (newSortKey: keyof T | string) => {
        let currentKey = sortKey;
        let currentMode = sortMode;
        if (newSortKey !== currentKey) {
            setSortKey(newSortKey);
            currentKey = newSortKey;
            setSortMode("asc");
            currentMode = "asc";
        } else {
            switch (currentMode) {
                case "asc":
                    setSortMode("desc");
                    currentMode = "desc";
                    break;
                case "desc":
                    setSortMode(null);
                    currentMode = null;
                    break;
                case null:
                    setSortMode("asc");
                    currentMode = "asc";
                    break;
            }
        }


        //fire event to out side
        onSort(currentKey, currentMode);
    };
    const formatCurrency = (value: number | string | null | undefined) => {
        if (value === null || value === undefined || value === "") return "-";
        const num = Number(value);
        if (isNaN(num)) return "-";

        return new Intl.NumberFormat("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(num);
    };

    const renderCell = (col: any, row: T, rowIndex: number) => {
        if (col.render) return col.render(row, rowIndex);

        const raw = row[col.key as keyof T];

        // เช็คค่าว่างแบบไม่ทำให้ 0 กลายเป็น "-"
        const isEmpty = raw === null || raw === undefined || raw === "";
        if (isEmpty) {
            return <TruncatedTextWithTooltip text="-" />;
        }

        if (col.type === "date") {
            return (
                <TruncatedTextWithTooltip
                    truncate={col.truncate}
                    text={DateService.date(String(raw))}
                    width={col.width}
                />
            );
        }

        if (col.type === "datetime") {
            return (
                <TruncatedTextWithTooltip
                    truncate={col.truncate}
                    text={DateService.datetime(String(raw))}
                    width={col.width}
                />
            );
        }

        if (col.type === "time") {
            return (
                <TruncatedTextWithTooltip
                    truncate={col.truncate}
                    text={DateService.time(String(raw))}
                    width={col.width}
                />
            );
        }

        if (col.type === "currency") {
            return (
                <TruncatedTextWithTooltip
                    truncate={col.truncate}
                    text={formatCurrency(raw as any)}
                    width={col.width}
                />
            );
        }

        return (
            <TruncatedTextWithTooltip
                truncate={col.truncate}
                text={String(raw)}
                width={col.width}
            />
        );
    };

    return (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
            <div ref={tableTopRef} className="w-full bg-white rounded-lg">
                {showHeader && <div className="flex flex-row justify-between items-center mt-2 gap-3 bg-white p-4 rounded-t-lg  ">
                    <div className="flex gap-[20px] items-center">
                        <h2 className={`${textSize} font-bold text-gray-800 text-left`}>
                            {header}
                        </h2>
                        {customExtendHeader}
                    </div>
                    <div className="flex gap-3">
                        {showAdd && (
                            <div className="flex justify-end">
                                {addMode === "function" ? (
                                    <Button
                                        text={addButtonText}
                                        bgColor="GREEN.600"
                                        textColor="white"
                                        className="!w-auto !h-[34px] px-4"
                                        iconSize={16}
                                        onClick={addFunction}
                                    />
                                ) : (
                                    <Link to={createURL(0, addRedirectTo)}>
                                        <Button
                                            text={addButtonText}
                                            bgColor="GREEN.600"
                                            textColor="white"
                                            className="!w-auto !h-[40px] px-4"
                                            iconSize={16}
                                        />
                                    </Link>
                                )}
                            </div>
                        )}

                        {customButton}
                    </div>
                </div>}

                <div className="overflow-x-auto rounded-lg overflow-hidden">
                    <table className="w-full table-auto border-collapse text-sm sm:text-base">
                        {
                            customTHead ? customTHead : <thead>
                                <tr className=" text-[#ffffff]">
                                    {columns.map((col, i) => (
                                        <th
                                            key={i}
                                            className={`text-left py-3 px-3 ${col.class || ""} ${i === 0 ? "rounded-l-[10px]" : ""} ${i === (columns.length - 1) ? "rounded-r-[10px]" : ""}`}
                                            style={{ maxWidth: col.width, width: col.width, backgroundColor: "#009640", color: "#ffffff" }}
                                        >
                                            <div
                                                role="button"
                                                tabIndex={col.sort ? 0 : -1}
                                                className="flex items-center justify-start gap-[10px]"
                                                onClick={() => {
                                                    if (col.sort) {
                                                        handleSortChange(col.key);
                                                    }
                                                }}
                                                onKeyDown={(e) => {
                                                    if (!col.sort) return;
                                                    if (e.key === "Enter" || e.key === " ") {
                                                        e.preventDefault();
                                                        handleSortChange(col.key);
                                                    }
                                                }}
                                            >
                                                <div>{col.header}</div>
                                                <div className="flex items-center h-full">
                                                    {col.key === sortKey ? (
                                                        <>
                                                            {sortMode === "asc" ? (
                                                                <>
                                                                    <div className="relative w-[10px] h-[5px] pr-[15px]">
                                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="absolute top-1/2 -translate-y-1/2 left-1/2 size-5">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25 12 21m0 0-3.75-3.75M12 21V3" />
                                                                        </svg>
                                                                    </div>
                                                                </>
                                                            ) : sortMode === "desc" ? (
                                                                <>
                                                                    <div className="relative w-[10px] h-[5px] pr-[15px]">
                                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="absolute top-1/2 -translate-y-1/2 left-1/2 size-5">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75 12 3m0 0 3.75 3.75M12 3v18" />
                                                                        </svg>
                                                                    </div>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <div className="relative w-[10px] h-[5px] pr-[15px]">
                                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-[4px] size-5">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75 12 3m0 0 3.75 3.75M12 3v18" />
                                                                        </svg>
                                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="absolute top-1/2 -translate-y-1/2 left-1/2 translate-x-[4px] size-5">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25 12 21m0 0-3.75-3.75M12 21V3" />
                                                                        </svg>
                                                                    </div>
                                                                </>
                                                            )}
                                                        </>
                                                    ) : (
                                                        <>
                                                            {col.sort && <div className="relative w-[5px] h-[5px] pr-[15px]">
                                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-[4px] size-5">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75 12 3m0 0 3.75 3.75M12 3v18" />
                                                                </svg>
                                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="absolute top-1/2 -translate-y-1/2 left-1/2 translate-x-[4px] size-5">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25 12 21m0 0-3.75-3.75M12 21V3" />
                                                                </svg>
                                                            </div>}
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </th>
                                    ))}
                                    {showAction && (
                                        <th className="text-center py-3" style={{ maxWidth: "12rem" }}>จัดการ</th>
                                    )}
                                </tr>
                            </thead>
                        }

                        <tbody>

                            {data.length === 0 && showEmpty ? (
                                <tr>
                                    <td colSpan={columns.length + (showAction ? 1 : 0)}>
                                        <div className="flex justify-center items-center py-10 text-[14px] font-bold text">
                                            <Empty description={
                                                <span className="text-[14px] font-bold text-[#000000D9]"
                                                    style={{ fontFamily: "IBM Plex Sans Thai, sans-serif" }}
                                                >
                                                    No Data
                                                </span>
                                            } />
                                        </div>
                                    </td>
                                </tr>
                            ) :
                                (data.map((row, index) => (
                                    <tr
                                        key={index}
                                        className="border-b bg-white hover:bg-gray-50 transition"
                                    >

                                        {columns.map((col, i) => (
                                            // <td
                                            //     key={i}
                                            //     className={`py-3 text-gray-800 ${col.class || ""}`}
                                            //     style={{ maxWidth: col.width }}
                                            // >
                                            //     {col.render ? (
                                            //         col.render(row, index)
                                            //     ) : col.type ? (
                                            //         col.type === "date" ? (
                                            //             <>
                                            //                 {
                                            //                     row[col.key as keyof T] ?
                                            //                         <TruncatedTextWithTooltip truncate={col.truncate} text={DateService.date(
                                            //                             row[col.key as keyof T] as string
                                            //                         )} width={col.width} />
                                            //                         : <TruncatedTextWithTooltip text="-" />}
                                            //             </>
                                            //         ) : col.type === "datetime" ? (
                                            //             <>
                                            //                 {row[col.key as keyof T] ? <TruncatedTextWithTooltip truncate={col.truncate} text={DateService.datetime(
                                            //                     row[col.key as keyof T] as string
                                            //                 )} width={col.width} /> : <TruncatedTextWithTooltip text="-" />}
                                            //             </>
                                            //         ) : col.type === "time" ? (
                                            //             <>
                                            //                 {row[col.key as keyof T] ? <TruncatedTextWithTooltip truncate={col.truncate} text={DateService.time(
                                            //                     row[col.key as keyof T] as string
                                            //                 )} width={col.width} /> : <TruncatedTextWithTooltip text="-" />}
                                            //             </>
                                            //         ) : col.type === "currency" ? (
                                            //             <TruncatedTextWithTooltip
                                            //                 truncate={col.truncate}
                                            //                 text={formatCurrency(row[col.key as keyof T] as any)}
                                            //                 width={col.width}
                                            //             />
                                            //         ) : (
                                            //             <TruncatedTextWithTooltip truncate={col.truncate} text={(row[col.key as keyof T])} width={col.width} />
                                            //         )
                                            //     ) : (
                                            //         <TruncatedTextWithTooltip truncate={col.truncate} text={(row[col.key as keyof T])} width={col.width} />
                                            //     )}
                                            // </td>
                                            <td
                                                key={i}
                                                className={`py-3 text-gray-800 ${col.class || ""}`}
                                                style={{ maxWidth: col.width }}
                                            >
                                                {renderCell(col, row, index)}
                                            </td>
                                        ))}

                                        {showAction && (
                                            <td className="py-3 flex gap-2 justify-center items-center">
                                                {/* Toggle */}
                                                {showToggle && (
                                                    <>
                                                        <ConfigProvider
                                                            theme={{
                                                                token: {
                                                                    colorPrimary: COLORS.GREEN[700],
                                                                },
                                                            }}
                                                        >
                                                            <Switch
                                                                value={row[toggleKey]}
                                                                onChange={(checked: boolean) => {
                                                                    toggleFunction(row, index, checked);
                                                                }}
                                                            />
                                                        </ConfigProvider>
                                                    </>
                                                )}

                                                {/* View */}
                                                {showView &&
                                                    (viewMode === "function" ? (
                                                        <TooltipCustom title="ดูข้อมูล">
                                                            <Button
                                                                iconSrc="/icons/view.svg"
                                                                outline
                                                                bgColor="BLUE.500"
                                                                className="!w-[42px] !h-[32px]"
                                                                onClick={() =>
                                                                    viewFunction(row, indexOfFirstItem + index)
                                                                }
                                                            />
                                                        </TooltipCustom>
                                                    ) : (
                                                        <TooltipCustom title="ดูข้อมูล">
                                                            <Link to={createURL(index, viewRedirectTo)}>
                                                                <Button
                                                                    iconSrc="/icons/view.svg"
                                                                    outline
                                                                    bgColor="BLUE.500"
                                                                    className="!w-[42px] !h-[32px]"
                                                                />
                                                            </Link>
                                                        </TooltipCustom>
                                                    ))}

                                                {/* Edit */}
                                                {showEdit &&
                                                    (editMode === "function" ? (
                                                        <TooltipCustom title="แก้ไข">
                                                            <Button
                                                                iconSrc="/icons/edit.svg"
                                                                outline
                                                                bgColor="GREEN.500"
                                                                className="!w-[42px] !h-[32px]"
                                                                onClick={() =>
                                                                    editFunction(row, indexOfFirstItem + index)
                                                                }
                                                            />
                                                        </TooltipCustom>
                                                    ) : (
                                                        <TooltipCustom title="แก้ไข">
                                                            <Link to={createURL(index, editRedirectTo)}>
                                                                <Button
                                                                    iconSrc="/icons/edit.svg"
                                                                    outline
                                                                    bgColor="GREEN.500"
                                                                    className="!w-[42px] !h-[32px]"
                                                                />
                                                            </Link>
                                                        </TooltipCustom>
                                                    ))}

                                                {/* Delete */}
                                                {showDelete &&
                                                    (deleteMode === "function" ? (
                                                        <TooltipCustom title="ลบข้อมูล">
                                                            <Button
                                                                iconSrc="/icons/delete.svg"
                                                                outline
                                                                bgColor="RED.500"
                                                                className="!w-[42px] !h-[32px]"
                                                                onClick={() =>
                                                                    deleteFunction(row, indexOfFirstItem + index)
                                                                }
                                                            />
                                                        </TooltipCustom>
                                                    ) : (
                                                        <TooltipCustom title="ลบข้อมูล">
                                                            <Link to={createURL(index, deleteRedirectTo)}>
                                                                <Button
                                                                    iconSrc="/icons/delete.svg"
                                                                    outline
                                                                    bgColor="RED.500"
                                                                    className="!w-[42px] !h-[32px]"
                                                                />
                                                            </Link>
                                                        </TooltipCustom>
                                                    ))}
                                            </td>
                                        )}
                                    </tr>
                                )))
                            }
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {showPagging && <div className="w-full flex justify-center sm:justify-end mt-4 pr-2 sm:pr-4">
                    <div className="flex flex-col sm:flex-row items-center gap-3 text-sm sm:text-base">
                        <span className="text-gray-600">
                            Showing {indexOfFirstItem + 1} to {indexOfFirstItem + data.length}{" "}
                            of {totalItem}
                        </span>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => handlePageChange(1)}
                                disabled={page === 1}
                                className={`px-2 text-gray-500 hover:text-[#00b34e] transition ${page === 1 ? "opacity-40 cursor-not-allowed" : ""
                                    }`}
                            >
                                «
                            </button>
                            <button
                                onClick={() => handlePageChange(Math.max(page - 1, 1))}
                                disabled={page === 1}
                                className={`px-2 text-gray-500 hover:text-[#00b34e] transition ${page === 1 ? "opacity-40 cursor-not-allowed" : ""
                                    }`}
                            >
                                ‹
                            </button>

                            <button className="w-[42px] h-[42px] border border-[#1659A2] text-[#1659A2] rounded-full flex items-center justify-center font-medium">
                                {page}
                            </button>

                            <button
                                onClick={() => handlePageChange(Math.min(page + 1, totalPage))}
                                disabled={page === totalPage || page > totalPage}
                                className={`px-2 text-gray-500 hover:text-[#00b34e] transition ${page === totalPage || page > totalPage ? "opacity-40 cursor-not-allowed" : ""
                                    }`}
                            >
                                ›
                            </button>
                            <button
                                onClick={() => handlePageChange(totalPage)}
                                disabled={page === totalPage || page > totalPage}
                                className={`px-2 text-gray-500 hover:text-[#00b34e] transition ${page === totalPage || page > totalPage ? "opacity-40 cursor-not-allowed" : ""
                                    }`}
                            >
                                »
                            </button>

                            <ConfigProvider
                                theme={{
                                    components: {
                                        Select: {
                                            activeBorderColor: "#00b34e",
                                            borderRadius: 8,
                                            hoverBorderColor: "#00b34e",
                                            activeOutlineColor: "rgba(0, 0, 0, 0)",
                                            zIndexPopup: 3000,
                                        },
                                    },
                                }}
                            >
                                <Select
                                    value={itemsPerPage}
                                    onChange={(e) => {
                                        handleSizeChange(Number(e));
                                    }}
                                    style={{ height: 42 }}
                                >
                                    {[20, 30, 50].map((n) => (
                                        <Select.Option key={n} value={n}>
                                            {n}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </ConfigProvider>
                        </div>
                    </div>
                </div>}
            </div>
        </div>
    )
}