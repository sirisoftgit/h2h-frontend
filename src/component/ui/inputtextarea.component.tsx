import React, { useState } from "react";
import { Input } from "antd";
import { COLORS } from "../../const/color.const";

interface IInputTextProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  maxLength?: number;
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
  focusColor?: string;
  errorColor?: string;
  invalid?: boolean;
  disabled?: boolean;
  rows?: number;
}

const getColorValue = (colorKey?: string): string | undefined => {
  if (!colorKey) return undefined;
  const [group, shade] = colorKey.split(".");
  const colorGroup = (COLORS as any)[group];
  if (!colorGroup) return colorKey;
  return colorGroup[shade] || colorGroup;
};

const InputTextArea: React.FC<IInputTextProps> = ({
  value: initialValue = "",
  placeholder = "",
  onChange,
  required = false,
  maxLength = 300,
  bgColor = "white",
  textColor = "black.700",
  borderColor = "black.300",
  focusColor = "green.500",
  errorColor = "red.600",
  invalid = false,
  disabled,
  rows = 4,
}) => {
  const [value, setValue] = useState(initialValue);
  const [errorMsg, setErrorMsg] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setValue(val);
    onChange?.(val);

    if (required && val.trim() === "") {
      setErrorMsg("กรุณากรอกข้อมูล");
    } else if (!/^[\u0E00-\u0E7F\sA-Za-z]+$/.test(val) && val.trim() !== "") {
      setErrorMsg("กรุณากรอกเฉพาะตัวอักษรเท่านั้น");
    } else if (val.length > maxLength) {
      setErrorMsg(`ห้ามกรอกเกิน ${maxLength} ตัวอักษร`);
    } else {
      setErrorMsg("");
    }
  };

  const isError = errorMsg !== "" || invalid;

  const currentBorderColor = isError
    ? getColorValue(errorColor)
    : isFocused
    ? getColorValue(focusColor)
    : getColorValue(borderColor);

  return (
    <div>
      <Input.TextArea
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        maxLength={maxLength}
        disabled={disabled}
        rows={rows}
        style={{
          backgroundColor: getColorValue(bgColor),
          color: getColorValue(textColor),
          border: `1px solid ${currentBorderColor}`,
          boxShadow: isFocused
            ? `0 0 0 2px ${getColorValue(focusColor)}33`
            : isError
            ? `0 0 0 2px ${getColorValue(errorColor)}33`
            : "none",
          fontSize: "15px",
          borderRadius: "6px",
          transition: "all 0.2s ease",
          cursor: disabled ? "not-allowed" : "text",
        }}
      />
      {isError && (
        <div className="mt-1 text-sm" style={{ color: getColorValue(errorColor) }}>
          {errorMsg}
        </div>
      )}
    </div>
  );
};

export default InputTextArea;
