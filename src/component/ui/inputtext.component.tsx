import React, { memo } from "react";
import { ConfigProvider, Input } from "antd";
import { COLORS } from "../../const/color.const";

interface IInputTextProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  maxLength?: number;
  minLength?: number;
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
  focusColor?: string;
  errorColor?: string;
  invalid?: boolean;
  disabled?: boolean;
  submited?: boolean;
  forceErrorMessage?: string;
  alphaNumeric?: boolean;
  num?: boolean;
  lpssubmited?: boolean;
}

const getColorValue = (colorKey?: string): string | undefined => {
  if (!colorKey) return undefined;
  const [group, shade] = colorKey.split(".");
  const colorGroup = (COLORS as any)[group];
  if (!colorGroup) return colorKey;
  return colorGroup[shade] || colorGroup;
};

const InputText = memo(({
  value = "",
  placeholder = "",
  onChange,
  required = false,
  maxLength = undefined,
  minLength = undefined,
  bgColor = "white",

  textColor = "BLACK.800",
  borderColor = "BLACK.300",
  focusColor = "GREEN.500",
  errorColor = "#FF3D32",
  disabled,
  submited = false,
  forceErrorMessage = undefined,
  alphaNumeric = false,
  num = false,
  lpssubmited = false
}: IInputTextProps) => {
  const [isFocused, setIsFocused] = React.useState(false);
  //const [errorMsg, setErrorMsg] = React.useState("");
  const [isDirty, setIsDirty] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsDirty(true)
    let val = e.target.value;

    if (alphaNumeric) {
      val = val.replace(/[^a-zA-Z0-9]/g, "");
    }

    if (num) {
      val = val.replace(/[^0-9]/g, "");
    }

    /*if (val.length >= maxLength) {
      val = val.slice(0, maxLength);
    }

    if (required && val.trim() === "") {
      setErrorMsg("กรุณากรอกข้อมูล");
    } else if (val.length >= maxLength) {
      val = val.slice(0, maxLength - 1);
      setErrorMsg(`ห้ามกรอกเกิน ${maxLength - 1} ตัวอักษร`);
    } else {
      setErrorMsg("");
    }*/

    onChange?.(val);
  };

  const currentBorderColor = (forceErrorMessage || (required && isDirty && !(value)) || (required && !(value) && submited) || (required && !(value) && lpssubmited))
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
            maxLength={maxLength}
            minLength={minLength}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            disabled={disabled}
            className={`border rounded px-3 py-5 bg-white text-black`}
            style={{
              backgroundColor: disabled
                ? getColorValue("BLACK.100")
                : getColorValue(bgColor),
              color: getColorValue(textColor),
              border: `1px solid ${currentBorderColor}`,
              boxShadow: "none",
              height: "38px",

              borderRadius: "6px",
              transition: "all 0.2s ease",
              cursor: "text",
              fontFamily: "IBM Plex Sans Thai, sans-serif",
            }}
          />
        </div>
      </ConfigProvider>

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
    </div>
  );
})

export default InputText;
