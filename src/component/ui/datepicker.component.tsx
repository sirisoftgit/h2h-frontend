"use client";

import React from "react";
import { ConfigProvider, DatePicker, TimePicker, Space } from "antd";
import th from "antd/es/date-picker/locale/th_TH";
import thTH from "antd/es/locale/th_TH";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/th";
import locale from "antd/es/date-picker/locale/th_TH";
import {
  CalendarOutlined,
  ClockCircleOutlined,
  CloseCircleFilled,
} from "@ant-design/icons";
import type { DatePickerProps } from "antd";
import buddhistEra from "dayjs/plugin/buddhistEra";

dayjs.extend(buddhistEra);
dayjs.locale("th");

interface ICalendarOptionsProps {
  pickerType?: "time" | "date" | "month" | "year";
  showTime?: boolean;
  onChange?: DatePickerProps["onChange"];
  className?: string;
  placeholder?: string;
  value?: string | Dayjs | null;
  onClear?: () => void;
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
  onClear = () => {},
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

  const pickerValue: Dayjs | null =
    typeof value === "string"
      ? value.trim() === ""
        ? null
        : dayjs(value) // แปลง string เป็น Dayjs object
      : value ?? null;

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

  return (
    <Space direction="vertical" className={`w-full h-full ${className}`}>
      <ConfigProvider
        locale={globalBuddhistLocale}
        theme={{
          components: {
            DatePicker: {
              zIndexPopup: 2010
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
          {pickerType === "time" ? (
            <TimePicker
              value={pickerValue}
              placeholder={placeholderText}
              onChange={onChange}
              className="w-full text-base !text-gray-700 placeholder:!text-gray-400 !rounded-lg !border-2 !border-gray-300 "
              format="HH:mm"
            />
          ) : (
            <DatePicker
              getPopupContainer={() => document.body}
              value={pickerValue}
              placeholder={placeholderText}
              defaultValue={null}
              picker={pickerType === "date" ? undefined : pickerType}
              showTime={pickerType === "date" ? showTime : false}
              onChange={onChange}
              onOpenChange={onOpenChange}
              className="w-full h-full text-base !text-gray-700 placeholder:!text-gray-400 "
              suffixIcon={null}
              locale={locale}
              format={(value) => {
                if (pickerType === "date") {
                  return value.format("DD MMM BBBB");
                } else if (pickerType === "month") {
                  return value.format("MMM BBBB");
                } else return value.format("BBBB");
              }}
            />
          )}

          <div className="absolute right-0 h-full w-10 flex items-center justify-center bg-[#009640] text-white rounded-r-lg">
            {pickerType === "time" ? (
              <ClockCircleOutlined />
            ) : (
              <CalendarOutlined />
            )}
          </div>

          {pickerValue ? (
            <div className="absolute right-11 h-full w-5 flex items-center justify-center text-[#BFBFBF] cursor-pointer">
              <CloseCircleFilled
                onClick={() => {
                  onClear();
                }}
              />
            </div>
          ) : (
            <></>
          )}
        </div>
      </ConfigProvider>
    </Space>
  );
};

export default DatePickerComponent;

// _______________How to use example_______________
// <Calendar_Options pickerType="year" />  <-- use this line
// pickerType have time, date, month, year for ready to use
