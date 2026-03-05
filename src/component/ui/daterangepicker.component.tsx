"use client";

import React from "react";
import { ConfigProvider, DatePicker, Space } from "antd";
const { RangePicker } = DatePicker;
import th from "antd/es/date-picker/locale/th_TH";
import thTH from "antd/es/locale/th_TH";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/th";
import locale from "antd/es/date-picker/locale/th_TH";
import {
    CalendarOutlined,
    CloseCircleFilled,
} from "@ant-design/icons";
import type { DatePickerProps } from "antd";
import buddhistEra from "dayjs/plugin/buddhistEra";
import { COLORS } from "../../const/color.const";
import { RangePickerProps } from "antd/es/date-picker";

dayjs.extend(buddhistEra);
dayjs.locale("th");

interface ICalendarOptionsProps {
    showTime?: boolean;
    onChange?: RangePickerProps["onChange"];
    className?: string;
    placeholder?: [string, string];
    value?: DateRangeValue | null;
    onClear?: () => void;
    required?: boolean,
    errorColor?: string,
    submited?: boolean,
    forceErrorMessage?: string;
    disabled?: boolean;
    maxRangeMonths?: number;
}

export type DateRangeValue = [Dayjs | null, Dayjs | null];

// Locale Buddhist
const buddhistLocale: typeof th = {
    ...th,
    lang: {
        ...th.lang,
        fieldDateFormat: "YYYY/MMMM/DD",
        fieldDateTimeFormat: "YYYY/MMMM/DD HH:mm:ss",
        yearFormat: "YYYY",
        cellYearFormat: "YYYY",
    },
};

const globalBuddhistLocale: typeof thTH = {
    ...thTH,
    DatePicker: {
        ...thTH.DatePicker!,
        lang: buddhistLocale.lang,
    },
};

const DateRangePickerComponent: React.FC<ICalendarOptionsProps> = ({
    showTime = false,
    onChange = () => { },
    className,
    placeholder,
    value,
    onClear = () => { },
    required = false,
    errorColor = "#FF3D32",
    submited = false,
    forceErrorMessage = undefined,
    disabled = false,
    maxRangeMonths = undefined,

}) => {
    const [isDirty, setIsDirty] = React.useState(false);

    const [open, setOpen] = React.useState(false);

    const getColorValue = (colorKey?: string): string | undefined => {
        if (!colorKey) return undefined;
        const [group, shade] = colorKey.split(".");
        const colorGroup = (COLORS as any)[group];
        if (!colorGroup) return colorKey;
        return colorGroup[shade] || colorGroup;
    };

    const pickerValue: DateRangeValue | null =
        Array.isArray(value)
            ? value
            : null;

    const intervalRef = React.useRef<any>(null);
    const onOpenChange = (open: boolean) => {
        if (open) {
            intervalRef.current = setInterval(() => {
                const years = document.querySelectorAll(
                    ".ant-picker-panel .ant-picker-year-btn, .ant-picker-panel .ant-picker-decade-btn, .ant-picker-header-view, .ant-picker-cell-inner"
                );

                years.forEach((el: any) => {
                    const num = parseInt(el.innerText);
                    if (isNaN(num)) return;
                    if (num < 1800) return;
                    if (num > 2200) return;

                    el.innerText = num + 543;
                });
            }, 50);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        }
    };

    const currentBorderColor = (forceErrorMessage || (required && isDirty && !(value)) || (required && !(value) && submited))
        ? getColorValue(errorColor)
        : getColorValue("BLACK.300");

    const hasValue =
        pickerValue?.[0] !== null || pickerValue?.[1] !== null;

    const getYearMonth = (date: Dayjs) => date.year() * 12 + date.month();

    const disabledByMaxMonths = (months: number): RangePickerProps["disabledDate"] =>
        (current, { from, type }) => {
            if (!from) return false;

            const minDate = from.add(-months, "months").startOf("day");
            const maxDate = from.add(months, "months").endOf("day");

            switch (type) {
                case "year":
                    return current.year() < minDate.year() || current.year() > maxDate.year();

                case "month":
                    return (
                        getYearMonth(current) < getYearMonth(minDate) ||
                        getYearMonth(current) > getYearMonth(maxDate)
                    );

                default: // date
                    return current.isBefore(minDate) || current.isAfter(maxDate);
            }
        };


    return (
        <Space direction="vertical" className={`w-full h-full ${className}`}>
            <ConfigProvider
                locale={globalBuddhistLocale}
                theme={{
                    components: {
                        DatePicker: {
                            colorBorder: currentBorderColor,
                            borderRadius: 6,
                            zIndexPopup: 2010,
                            fontFamily: "IBM Plex Sans Thai, sans-serif",

                        },
                    },
                    token: {
                        colorPrimary: "#009640",
                        colorText: "#065f46",
                        borderRadius: 8,
                    },
                }}
            >
                <div className="relative w-full h-10 flex items-center">
                    <RangePicker
                        getPopupContainer={() => document.body}
                        value={pickerValue}
                        open={open}
                        placeholder={placeholder}
                        defaultValue={undefined}
                        picker={"date"}
                        showTime={showTime}
                        disabledDate={maxRangeMonths ? disabledByMaxMonths(maxRangeMonths) : undefined}
                        onChange={(dates, dateStrings) => {
                            setIsDirty(true);
                            onChange?.(dates, dateStrings);
                            setOpen(false);
                        }}
                        onOpenChange={(nextOpen) => {
                            setOpen(nextOpen);     // ✅ คลิกที่อื่น/กด ESC/กด input จะ sync ให้ปิด-เปิดได้
                            onOpenChange(nextOpen); // ✅ ของเดิมคุณ (ทำ พ.ศ.)
                        }}
                        className="w-full h-full text-base !text-gray-700 placeholder:!text-gray-400 "
                        suffixIcon={null}
                        locale={locale}
                        format="DD/MM/BBBB"
                        separator=" - "
                        disabled={disabled}
                    />
                    <div
                        role="button"
                        tabIndex={0}
                        aria-label={open ? "ปิดปฏิทิน" : "เปิดปฏิทิน"}
                        className="absolute right-0 h-full w-10 flex items-center justify-center bg-[#009640] text-white rounded-r-lg"
                        onClick={() => setOpen((v) => !v)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setOpen((v) => !v);
                            }
                        }}
                    >
                        <CalendarOutlined />
                    </div>

                    {(hasValue) && !disabled ? (
                        <div className="absolute right-11 h-full w-5 flex items-center justify-center text-[#BFBFBF] cursor-pointer">
                            <CloseCircleFilled
                                onClick={() => {
                                    setIsDirty(true)
                                    onClear();
                                }}
                            />
                        </div>
                    ) : (
                        <></>
                    )}
                </div>
                {((required && isDirty && !(value)) || (required && !(value) && submited)) && (
                    <div
                        className="mt-[5px] text-[10px] font-normal"
                        style={{ color: getColorValue(errorColor) }}
                    >
                        กรุณากรอกข้อมูล
                    </div>
                )}
                {
                    forceErrorMessage && <div
                        className="mt-[5px] text-[10px] font-normal"
                        style={{ color: getColorValue(errorColor) }}
                    >
                        {forceErrorMessage}
                    </div>
                }
            </ConfigProvider>
        </Space>
    );
};

export default DateRangePickerComponent;
