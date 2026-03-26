import React, { memo, useEffect, useState } from "react";
import { ConfigProvider, Input, InputNumber, InputNumberProps } from "antd";
import { COLORS } from "../../const/color.const";

interface IInputNumberFormatProps {
  value?: number;
  placeholder?: string;
  onChange?: (value: number | null) => void;
  required?: boolean;
  maxDecimal?: number; // จำนวนทศนิยม
  disabled?: boolean;
  errorColor?: string,
  submited?: boolean,
  forceErrorMessage?: string;
  suffix?: string;
  lpssubmited?: boolean
}

const getColorValue = (colorKey?: string): string | undefined => {
  if (!colorKey) return undefined;
  const [group, shade] = colorKey.split(".");
  const colorGroup = (COLORS as any)[group];
  if (!colorGroup) return colorKey;
  return colorGroup[shade] || colorGroup;
};

const InputNumberFormat = memo(
  ({
    value,
    placeholder,
    onChange = (value: number | null) => { },
    required = false,
    maxDecimal = 2,
    disabled,
    errorColor = "#FF3D32",
    submited = false,
    forceErrorMessage = undefined,
    suffix = "",
    lpssubmited = false
  }: IInputNumberFormatProps) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isDirty, setIsDirty] = useState(false);

    const formatter: InputNumberProps<number>["formatter"] = (val) => {
      if (val === undefined || val === null) return "";

      const raw = String(val).replace(/,/g, "");

      if (isFocused) {
        const [intPart = "", fracPart] = raw.split(".");
        const intComma = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return fracPart !== undefined ? `${intComma}.${fracPart}` : intComma;
      }

      const n = Number(raw);
      if (Number.isNaN(n)) return "";

      const [start, end] = n.toFixed(maxDecimal).split(".");
      const v = start.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      const base = maxDecimal > 0 ? `${v}.${end}` : v;

      return suffix ? `${base}${suffix}` : base; //


    };

    const parser: InputNumberProps<number>["parser"] = (val) => {
      const raw = String(val ?? "")
        .replace(/,/g, "")
        .replace(suffix, "") // ✅ ตัด suffix ออก
        .replace(/%/g, "")   // กันพิมพ์ % เอง
        .trim();
      if (raw === "") return NaN;
      const n = Number(raw);
      return Number.isNaN(n) ? NaN : n;
    };

    const handleBlur = () => {
      setIsFocused(false);
      if (value === undefined || value === null) {
        onChange(null);
        return;
      }
      onChange(Number(value.toFixed(maxDecimal)));
    };

    const handleChange = (val: number | null) => {
      setIsDirty(true);
      onChange(val);
    };

    const handleInput = (val: any) => {
      if (val === '') {
        onChange(null);
      }
    }



    const isEmpty = value === null || value === undefined || value === 0;

    const isError =
      forceErrorMessage ||
      (required && isDirty && isEmpty) ||
      (required && submited && isEmpty) ||
      (required && lpssubmited && isEmpty);

    return (
      <div>
        <ConfigProvider
          theme={{
            token: {
              colorTextDisabled: getColorValue("BLACK.800")!, // หรือ BLACK.700 ตามที่อยากได้
            },
            components: {
              InputNumber: {
                fontFamily: "IBM Plex Sans Thai, sans-serif",

              }
            }
          }}
        >
          <InputNumber
            value={value}
            placeholder={placeholder}
            formatter={formatter}
            parser={parser}
            onFocus={() => setIsFocused(true)}
            onChange={handleChange}
            onBlur={handleBlur}
            onInput={handleInput}
            disabled={disabled}
            controls={false}
            className={`border rounded py-5 flex items-center bg-white text-black`}
            onKeyDown={(e) => {
              const allowed = [
                "Backspace",
                "Delete",
                "ArrowLeft",
                "ArrowRight",
                "Tab",
              ];

              if (
                !allowed.includes(e.key) &&
                !/[0-9.]/.test(e.key)
              ) {
                e.preventDefault();
              }
            }}
            style={{
              backgroundColor: disabled
                ? getColorValue("BLACK.100")
                : "#fff",
              border: `1px solid ${isError
                ? getColorValue("RED.600")
                : isFocused
                  ? getColorValue("GREEN.500")
                  : getColorValue("BLACK.300")
                }`,
              boxShadow: "none",
              height: "38px",
              width: "100%",
              borderRadius: "6px",
              transition: "all 0.2s ease",
              cursor: "text",
              fontFamily: "IBM Plex Sans Thai, sans-serif",
            }}
          />
        </ConfigProvider>

        {isError && (
          <div
            className="mt-[5px] text-[10px]"
            style={{ color: getColorValue("RED.600") }}
          >
            {forceErrorMessage
              ? forceErrorMessage
              : lpssubmited
                ? "ไม่มีข้อมูลจากระบบต้นทาง"
                : "กรุณากรอกข้อมูล"}
          </div>
        )}
      </div>
    );
  }
);

export default InputNumberFormat;