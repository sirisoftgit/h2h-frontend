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
import { COLORS } from "../../const/color.const";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";

dayjs.extend(buddhistEra);
dayjs.locale("th");
dayjs.extend(isSameOrAfter);

interface ICalendarOptionsProps {
  pickerType?: "time" | "date" | "month" | "year";
  showTime?: boolean;
  onChange?: DatePickerProps["onChange"];
  className?: string;
  placeholder?: string;
  value?: string | Dayjs | null;
  onClear?: () => void;
  required?: boolean,
  errorColor?: string,
  submited?: boolean,
  forceErrorMessage?: string;
  disabled?: boolean;
  minDate?: Dayjs | string;
  maxDate?: Dayjs | string;
  lpssubmited?: boolean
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
  onChange = (val: Dayjs | null) => { },
  className,
  placeholder,
  value,
  onClear = () => { },
  required = false,
  errorColor = "#FF3D32",
  submited = false,
  forceErrorMessage = undefined,
  disabled = false,
  minDate,
  maxDate,
  lpssubmited = false

}) => {
  const [isDirty, setIsDirty] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const minDateValue: Dayjs | null =
    typeof minDate === "string"
      ? minDate.trim() === ""
        ? null
        : dayjs(minDate)
      : minDate ?? null;
  const getColorValue = (colorKey?: string): string | undefined => {
    if (!colorKey) return undefined;
    const [group, shade] = colorKey.split(".");
    const colorGroup = (COLORS as any)[group];
    if (!colorGroup) return colorKey;
    return colorGroup[shade] || colorGroup;
  };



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

  const maxDateValue: Dayjs | null =
    typeof maxDate === "string"
      ? maxDate.trim() === ""
        ? null
        : dayjs(maxDate)
      : maxDate ?? null;


  const currentBorderColor = (forceErrorMessage || (required && isDirty && !(value)) || (required && !(value) && submited)|| (required && !(value) && lpssubmited))
    ? getColorValue(errorColor)
    : getColorValue("BLACK.300");

  return (
    <Space direction="vertical" className={`w-full h-full ${className}`}>
      <ConfigProvider
        locale={globalBuddhistLocale}
        theme={{
          components: {
            DatePicker: {
              colorBorder: currentBorderColor,
              borderRadius: 6,
              zIndexPopup: 2010
            },
          },
          // token: {
          //   colorPrimary: "#009640",
          //   colorText: "#065f46",
          //   borderRadius: 8,
          // },
          token: {
            colorTextDisabled: getColorValue("BLACK.800")!, // หรือ BLACK.700 ตามที่อยากได้
          },
        }}
      >
        <div className="relative w-full h-10 flex items-center">
          {pickerType === "time" ? (
            <TimePicker
              value={pickerValue}
              placeholder={placeholderText}
              onChange={(date: dayjs.Dayjs, dateString: string | string[]) => {
                setIsDirty(true)
                onChange(date, dateString)
              }}
              className="w-full text-base !text-gray-700 placeholder:!text-gray-400 !rounded-lg !border-2 !border-gray-300 "
              format="HH:mm"
              disabled={disabled}
            />
          ) : (
            <DatePicker
              getPopupContainer={() => document.body}
              value={pickerValue}
              open={open}
              placeholder={placeholderText}
              defaultValue={null}
              picker={pickerType === "date" ? undefined : pickerType}
              showTime={pickerType === "date" ? showTime : false}
              onChange={(date: dayjs.Dayjs, dateString: string | string[]) => {
                setIsDirty(true)
                onChange(date, dateString)
                setOpen(false);
              }}
              onOpenChange={(nextOpen) => {
                setOpen(nextOpen);     // ✅ คลิกที่อื่น/กด ESC/กด input จะ sync ให้ปิด-เปิดได้
                onOpenChange(nextOpen); // ✅ ของเดิมคุณ (ทำ พ.ศ.)
              }}
              className="w-full h-full text-base !text-gray-700 placeholder:!text-gray-400 "
              suffixIcon={null}
              locale={locale}
              format={(value) => {
                if (pickerType === "date") {
                  return value.format("DD/MM/BBBB");
                } else if (pickerType === "month") {
                  return value.format("MM/BBBB");
                } else return value.format("BBBB");
              }}
              disabled={disabled}
              disabledDate={(current) => {
                if (!current) return false;

                const unit = pickerType === "date" ? "day" : pickerType;

                // ✅ กันวันที่น้อยกว่า minDate
                if (minDateValue && current.isBefore(minDateValue, unit)) return true;

                // ✅ กันวันที่มากกว่า maxDate
                if (maxDateValue && current.isSameOrAfter(maxDateValue, unit)) return true;

                return false;

              }}
            />
          )}

          <div
            role="button"
            tabIndex={0}
            className="absolute right-0 h-full w-10 flex items-center justify-center bg-[#009640] text-white rounded-r-lg"
            onClick={() => setOpen((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen((v) => !v);
              }
            }}>
            {pickerType === "time" ? (
              <ClockCircleOutlined />
            ) : (
              <CalendarOutlined />
            )}
          </div>

          {pickerValue && !disabled ? (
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
        {((required && !(value) && lpssubmited)) && (
          <div
            className="mt-[5px] text-[10px] font-normal"
            style={{ color: getColorValue(errorColor) }}
          >
            ไม่มีข้อมูลจากระบบต้นทาง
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

export default DatePickerComponent;

// _______________How to use example_______________
// <Calendar_Options pickerType="year" />  <-- use this line
// pickerType have time, date, month, year for ready to use
