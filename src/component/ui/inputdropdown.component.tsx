import React from "react";
import { Select, ConfigProvider } from "antd";
import { COLORS } from "../../const/color.const";

interface IInputDropdownProps {
  label?: string;
  name?: string;
  placeholder?: string;
  options: { value: string; label: string }[];
  required?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  bgColor?: string;
  borderColor?: string;
  textColor?: string;
  focusColor?: string;
}

const getColorValue = (path?: string): string | undefined => {
  if (!path) return undefined;
  if (path.startsWith("#")) return path;
  const parts = path.split(".");
  if (parts[0] === "SPECIAL") {
    const key = parts[1] as keyof typeof COLORS["SPECIAL"];
    return COLORS.SPECIAL[key];
  }
  const group = COLORS[parts[0] as keyof typeof COLORS];
  if (group && parts[1]) {
    return (group as any)[parseInt(parts[1])];
  }
  return undefined;
};

const InputDropdown: React.FC<IInputDropdownProps> = ({
  label,
  name,
  placeholder = "กรุณาเลือกข้อมูล",
  options,
  required = false,
  value,
  onChange,
  bgColor = "white",
  borderColor = "black.300",
  textColor = "black.600",
  focusColor = "green.600",
}) => {
  const bg = getColorValue(bgColor);
  const border = getColorValue(borderColor);
  const focus = getColorValue(focusColor);
  const text = getColorValue(textColor);

  return (
    <div className="flex flex-col mb-3">
      {label && (
        <label
          htmlFor={name}
          className="mb-1 font-semibold"
          style={{ color: text }}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <ConfigProvider
        theme={{
          components: {
            Select: {
              borderRadius: 6,               // ขอบมนสวยแบบ Input
              controlHeight: 40,             //  ความสูงเท่าช่องกรอก
              controlOutline: focus,         // สีตอน focus
              colorPrimary: focus,
              colorPrimaryHover: focus,
              colorPrimaryBorderHover: focus,
              optionSelectedBg: focus,
              optionSelectedColor: "#fff",
              controlPaddingHorizontal: 12,  //  padding ซ้ายขวา
            },
          },
          token: {
            borderRadius: 6,
            colorBorder: border,
            colorBorderSecondary: border,
            colorBgContainer: bg,
            colorText: text,
          },
        }}
      >
        <Select
          id={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={{
            width: "100%",
            backgroundColor: bg,
            color: text,
            textAlign: "left"
          }}
        >
          {options.map((opt) => (
            <Select.Option key={opt.value} value={opt.value}>
              {opt.label}
            </Select.Option>
          ))}
        </Select>
      </ConfigProvider>
    </div>
  );
};

export default InputDropdown;
