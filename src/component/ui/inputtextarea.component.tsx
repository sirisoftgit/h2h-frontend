import React, { useEffect, useState } from "react";
import { Input } from "antd";
import { COLORS } from "../../const/color.const";
import { TextAreaProps } from "antd/es/input";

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
  submited?: boolean;
  forceErrorMessage?: string;
  autoSize?: TextAreaProps["autoSize"];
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
  maxLength = 1000000,
  bgColor = "white",
  textColor = "BLACK.800",
  borderColor = "BLACK.300",
  focusColor = "GREEN.500",
  errorColor = "#FF3D32",
  invalid = false,
  disabled,
  rows = 4,
  autoSize,
  submited = false,
  forceErrorMessage = undefined

}) => {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue ?? "");
  }, [initialValue]);

  const [errorMsg, setErrorMsg] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isDirty, setIsDirty] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setIsDirty(true)
    const val = e.target.value;
    setValue(val);
    onChange?.(val);

    // if (required && val.trim() === "") {
    //   setErrorMsg("");
    // } else if (!/^[\u0E00-\u0E7F\sA-Za-z{}]+$/.test(val) && val.trim() !== "") {
    //   setErrorMsg("กรุณากรอกเฉพาะตัวอักษรเท่านั้น");
    // } else if (val.length > maxLength) {
    //   setErrorMsg(`ห้ามกรอกเกิน ${maxLength} ตัวอักษร`);
    // } else {
    //   setErrorMsg("");
    // }
  };

  const safeValue = (value ?? "");
  const isEmpty = safeValue.trim() === "";

  const showRequiredError =
    required && (submited || isDirty) && isEmpty;

  const displayError =
    forceErrorMessage ||
    (showRequiredError ? "กรุณากรอกข้อมูล" : errorMsg) ||
    "";

  const isError = !!displayError || invalid;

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
        autoSize={autoSize}
        style={{
          // backgroundColor: getColorValue(bgColor),
          backgroundColor: disabled
            ? getColorValue("BLACK.100")
            : getColorValue(bgColor),
          color: getColorValue(textColor),
          border: `1px solid ${currentBorderColor}`,
          boxShadow: "none",
          fontSize: "15px",
          borderRadius: "6px",
          transition: "all 0.2s ease",
          cursor: disabled ? "not-allowed" : "text",
          fontFamily: "IBM Plex Sans Thai, sans-serif",
        }}
      />
      {/* {((required && isDirty && !(value)) || (required && !(value) && submited)) && (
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
      {isError && (
        <div className="mt-1 text-sm" style={{ color: getColorValue(errorColor) }}>
          {errorMsg}
        </div>
      )} */}

      {displayError && (
        <div className="mt-[5px] text-[10px] font-normal" style={{ color: getColorValue(errorColor) }}>
          {displayError}
        </div>
      )}

    </div>
  );
};

export default InputTextArea;
