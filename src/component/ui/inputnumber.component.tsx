import React, { memo, useEffect, useState } from "react";
import { ConfigProvider, Input } from "antd";
import { COLORS } from "../../const/color.const";

interface IInputNumberFormatProps {
  value?: number | null;
  placeholder?: string;
  onChange?: (value: number | null) => void;
  required?: boolean;
  maxDecimal?: number; // จำนวนทศนิยม
  disabled?: boolean;
  submited?: boolean;
  forceErrorMessage?: string;
}

const getColorValue = (colorKey?: string): string | undefined => {
  if (!colorKey) return undefined;
  const [group, shade] = colorKey.split(".");
  const colorGroup = (COLORS as any)[group];
  if (!colorGroup) return colorKey;
  return colorGroup[shade] || colorGroup;
};

const formatNumber = (value: number, maxDecimal = 2) => {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: maxDecimal,
    maximumFractionDigits: maxDecimal,
  });
};

const parseNumber = (value: string): number | null => {
  const raw = value.replace(/,/g, "");
  if (raw === "" || isNaN(Number(raw))) return null;
  return Number(raw);
};

const InputNumberFormat = memo(
  ({
    value,
    placeholder,
    onChange,
    required = false,
    maxDecimal = 2,
    disabled,
    submited,
    forceErrorMessage,
  }: IInputNumberFormatProps) => {
    const [displayValue, setDisplayValue] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const [isDirty, setIsDirty] = useState(false);

    useEffect(() => {
      if (value !== null && value !== undefined) {
        setDisplayValue(formatNumber(value, maxDecimal));
      } else {
        setDisplayValue("");
      }
    }, [value, maxDecimal]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setIsDirty(true);
      const raw = e.target.value.replace(/,/g, "");

      // อนุญาตเฉพาะตัวเลขและ .
      if (!/^\d*\.?\d*$/.test(raw)) return;

      setDisplayValue(raw);
      onChange?.(parseNumber(raw));
    };

    const handleBlur = () => {
      setIsFocused(false);
      const num = parseNumber(displayValue);
      if (num !== null) {
        setDisplayValue(formatNumber(num, maxDecimal));
      }
    };

    const isError =
      forceErrorMessage ||
      (required && isDirty && !value) ||
      (required && !value && submited);

    return (
      <div>
        <ConfigProvider>
          <Input
            value={displayValue}
            placeholder={placeholder}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={handleBlur}
            disabled={disabled}
            style={{
              backgroundColor: disabled
                ? getColorValue("BLACK.100")
                : "#fff",
              border: `1px solid ${
                isError
                  ? getColorValue("RED.600")
                  : isFocused
                  ? getColorValue("GREEN.500")
                  : getColorValue("BLACK.300")
              }`,
              height: 38,
              borderRadius: 6,
              fontFamily: "IBM Plex Sans Thai, sans-serif",
            }}
          />
        </ConfigProvider>

        {isError && (
          <div
            className="mt-[5px] text-[10px]"
            style={{ color: getColorValue("RED.600") }}
          >
            {forceErrorMessage || "กรุณากรอกข้อมูล"}
          </div>
        )}
      </div>
    );
  }
);

export default InputNumberFormat;