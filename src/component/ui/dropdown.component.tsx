import React from "react";
import { ConfigProvider, Select } from "antd";
import { COLORS } from "../../const/color.const";

interface GenericSelectProps<T> {
  data: T[]; // ข้อมูล array อะไรก็ได้
  value?: string | number | boolean;
  onChange: (value: string | number | boolean, selected?: T) => void;
  placeholder?: string;
  labelKey: keyof T; // key สำหรับ label
  valueKey: keyof T; // key สำหรับ value
  style?: React.CSSProperties;
  disabled?: boolean;
  onClear?: () => void;
  required?: boolean,
  requiredError?: boolean,
  errorColor?: string,
  submited?: boolean,
  borderColor?: string;
  focusColor?: string;
  onOpen?: () => void;
  render?: (data: T, index: number) => React.ReactNode;
  forceErrorMessage?: string;
  showClear?: boolean
  lpssubmited?: boolean;
}

function Dropdown<T extends Record<string, any>>({
  data,
  value,
  onChange,
  placeholder = "เลือก",
  labelKey,
  valueKey,
  style,
  disabled,
  onClear = () => { },
  required = false,
  submited = false,
  errorColor = "#FF3D32",
  borderColor = "BLACK.300",
  focusColor = "GREEN.500",
  render = undefined,
  onOpen = () => { },
  forceErrorMessage = undefined,
  showClear = true,
  lpssubmited = false
}: GenericSelectProps<T>) {
  const [isFocused, setIsFocused] = React.useState(false);
  const [isDirty, setIsDirty] = React.useState(false);

  const getColorValue = (colorKey?: string): string | undefined => {
    if (!colorKey) return undefined;
    const [group, shade] = colorKey.split(".");
    const colorGroup = (COLORS as any)[group];
    if (!colorGroup) return colorKey;
    return colorGroup[shade] || colorGroup;
  };

  const currentBorderColor = (forceErrorMessage || (required && isDirty && !(value)) || (required && !(value) && submited) || (required && !(value) && lpssubmited))
    ? getColorValue(errorColor)
    : isFocused
      ? getColorValue(focusColor)
      : getColorValue(borderColor);

  const showError =
    (required && isDirty && !value) ||
    (required && !value && submited);

  const message = forceErrorMessage || (showError ? "กรุณากรอกข้อมูล" : "");

  return (
    <div>
      <ConfigProvider
        theme={{
          token: {
            colorTextDisabled: getColorValue("BLACK.800")!, // หรือ BLACK.700 ตามที่อยากได้
          },
          components: {
            Select: {
              colorBorder: currentBorderColor,
              activeBorderColor: currentBorderColor,
              hoverBorderColor: currentBorderColor,
              borderRadius: 6,
              activeOutlineColor: "rgba(0, 0, 0, 0)",
              zIndexPopup: 2010
            },
          },
        }}
      >
        <Select
          disabled={disabled}
          showSearch
          placeholder={placeholder}
          value={value || undefined}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(val) => {
            setIsDirty(true)
            const selected = data.find((item) => item[valueKey] === val);
            onChange(val, selected);
          }}
          optionFilterProp="children"
          style={{
            ...style, cursor: (disabled ? "default" : "pointer"),
          }}
          className="w-full h-[42px] text-black"
          getPopupContainer={() => document.body}
          allowClear={showClear}
          onClear={() => {
            setIsDirty(true)
            onClear()
          }}
          onOpenChange={onOpen}
        >
          {data.map((item, index) => (
            <Select.Option key={item[valueKey]} value={item[valueKey]}>
              {render ? render(item, index) : item[labelKey]}
            </Select.Option>
          ))}
        </Select>
      </ConfigProvider>

      {((required && !(value) && lpssubmited)) && (
        <div
          className="mt-[5px] text-[10px] font-normal"
          style={{ color: getColorValue(errorColor) }}
        >
          ไม่มีข้อมูลจากระบบต้นทาง
        </div>
      )}

      <div
        className="mt-[5px] text-[10px] font-normal min-h-[14px]"
        style={{ color: getColorValue(errorColor) }}
      >
        {message}
      </div>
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
}

export default Dropdown;
