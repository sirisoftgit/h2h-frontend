import React from "react";
import { ConfigProvider, Input } from "antd";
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
}

const getColorValue = (colorKey?: string): string | undefined => {
  if (!colorKey) return undefined;
  const [group, shade] = colorKey.split(".");
  const colorGroup = (COLORS as any)[group];
  if (!colorGroup) return colorKey;
  return colorGroup[shade] || colorGroup;
};

const InputText: React.FC<IInputTextProps> = ({
  value = "",
  placeholder = "",
  onChange,
  required = false,
  maxLength = 100,
  bgColor = "white",
  textColor = "black.800",
  borderColor = "black.900",
  focusColor = "green.500",
  errorColor = "red.600",
  invalid = false,
  disabled = false,
}) => {
  const [isFocused, setIsFocused] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    if (required && val.trim() === "") {
      setErrorMsg("กรุณากรอกข้อมูล");
    } else if (!/^[\u0E00-\u0E7F\sA-Za-z]+$/.test(val) && val.trim() !== "") {
      setErrorMsg("กรุณากรอกเฉพาะตัวอักษรเท่านั้น");
    } else if (val.length > maxLength) {
      setErrorMsg(`ห้ามกรอกเกิน ${maxLength} ตัวอักษร`);
    } else {
      setErrorMsg("");
    }

    onChange?.(val);
  };

  const isError = errorMsg !== "" || invalid;

  const currentBorderColor = isError
    ? getColorValue(errorColor)
    : isFocused
    ? getColorValue(focusColor)
    : getColorValue(borderColor);

  return (
    <div>
      <ConfigProvider
        theme={{
          components: {
            Input: {
              activeBorderColor: "#00b96b",
              hoverBorderColor: "#00b96b",
            },
          },
        }}
      >
        <div className="custom-input">
          <Input
            value={value}
            placeholder={placeholder}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            disabled={disabled}
            className={`border rounded px-3 py-5 bg-white text-black`}
            style={{
              backgroundColor: getColorValue(bgColor),
              color: getColorValue(textColor),
              border: `1px solid ${currentBorderColor}`,
              boxShadow: isFocused
                ? `0 0 0 2px ${getColorValue(focusColor)}33`
                : isError
                ? `0 0 0 2px ${getColorValue(errorColor)}33`
                : "none",
              height: "38px",
              fontSize: "15px",
              borderRadius: "6px",
              transition: "all 0.2s ease",
              cursor: disabled ? "not-allowed" : "text",
            }}
          />
        </div>
      </ConfigProvider>

      {isError && (
        <div
          className="mt-1 text-sm"
          style={{ color: getColorValue(errorColor) }}
        >
          {errorMsg}
        </div>
      )}
    </div>
  );
};

export default InputText;
