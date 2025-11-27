"use client";

import React from "react";
import { ConfigProvider, DatePicker, TimePicker, Space } from "antd";
import th from "antd/es/date-picker/locale/th_TH";
import thTH from "antd/es/locale/th_TH";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/th";
import locale from "antd/es/date-picker/locale/th_TH";
import { CalendarOutlined, ClockCircleOutlined } from "@ant-design/icons";
import type { DatePickerProps } from "antd";

dayjs.locale("th");

interface ICalendarOptionsProps {
  pickerType?: "time" | "date" | "month" | "year";
  showTime?: boolean;
  onChange?: DatePickerProps["onChange"];
  className?: string;
  placeholder?: string;
  value?: string | Dayjs | null;
}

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

const DatePickerComponent: React.FC<ICalendarOptionsProps> = ({
  pickerType = "date",
  showTime = false,
  onChange,
  className,
  placeholder,
  value,
}) => {
  const placeholderText =
    placeholder ??
    (pickerType === "date"
      ? "วันที่เปิดบัญชีเงินกู้"
      : pickerType === "month"
      ? "วันที่เปิดบัญชีเงินกู้เฉพาะเดือน"
      : pickerType === "year"
      ? "เลือกวันที่เปิดบัญชีเงินกู้เฉพาะปี"
      : "เลือกเวลาเปิดบัญชีเงินกู้");

  const disabledDate = (current: Dayjs) => {
    if (!current) return false;

    const now = dayjs();

    switch (pickerType) {
      case "month":
        return (
          current.year() < now.year() ||
          (current.year() === now.year() && current.month() < now.month())
        );
      case "year":
        return current.year() < now.year();
      default:
        return current < now.startOf("day");
    }
  };

  const pickerValue: Dayjs | null =
    typeof value === "string"
      ? value.trim() === ""
        ? null
        : dayjs(value) // แปลง string เป็น Dayjs object
      : value ?? null;

  // console.log("VALUE=", value, "PARSED=", pickerValue?.isValid());

  return (
    <Space direction="vertical" className={`w-full h-full ${className}`}>
      <ConfigProvider
        locale={globalBuddhistLocale}
        theme={{
          token: {
            colorPrimary: "#009640",
            colorText: "#065f46",
            borderRadius: 8,
          },
        }}
      >
        <div className="relative w-full h-10 flex items-center">
          {pickerType === "time" ? (
            <TimePicker
              value={pickerValue}
              placeholder={placeholderText}
              onChange={onChange}
              className="w-full text-base !text-gray-700 placeholder:!text-gray-400 !rounded-lg !border-2 !border-gray-300"
              format="HH:mm"
            />
          ) : (
            <DatePicker
              getPopupContainer={() => document.body}
              popupClassName="z-[11000]"
              value={pickerValue}
              placeholder={placeholderText}
              defaultValue={null}
              picker={pickerType === "date" ? undefined : pickerType}
              showTime={pickerType === "date" ? showTime : false}
              onChange={onChange}
              disabledDate={disabledDate}
              className="w-full h-full text-base !text-gray-700 placeholder:!text-gray-400"
              suffixIcon={null}
              locale={locale}
              format={
                pickerType === "date"
                  ? "DD MMM YYYY"
                  : pickerType === "month"
                  ? "MMM YYYY"
                  : "YYYY"
              }
            />
          )}

          <div className="absolute right-0 h-full w-10 flex items-center justify-center bg-[#009640] text-white rounded-r-lg">
            {pickerType === "time" ? (
              <ClockCircleOutlined />
            ) : (
              <CalendarOutlined />
            )}
          </div>
        </div>
      </ConfigProvider>
    </Space>
  );
};

export default DatePickerComponent;

// _______________How to use example_______________
// <Calendar_Options pickerType="year" />  <-- use this line
// pickerType have time, date, month, year for ready to use
