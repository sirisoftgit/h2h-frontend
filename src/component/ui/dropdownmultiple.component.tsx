import React from "react";
import { ConfigProvider, Select } from "antd";
import { COLORS } from "../../const/color.const";
import Checkbox from "./checkbox.component";

interface GenericSelectProps<
  T extends Record<string, any>,
  V extends string | number
> {
  data: T[]; // ข้อมูล array อะไรก็ได้
  value?: V[];
  onChange: (value: V[]) => void;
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
}

function DropdownMultiple<
  T extends Record<string, any>,
  V extends string | number
>({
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
  errorColor = "RED.600",
  borderColor = "BLACK.300",
  focusColor = "GREEN.500",
  render = undefined,
  onOpen = () => { },
  forceErrorMessage = undefined,
  showClear = true
}: GenericSelectProps<T, V>) {
  const [isFocused, setIsFocused] = React.useState(false);
  const [isDirty, setIsDirty] = React.useState(false);

  const getColorValue = (colorKey?: string): string | undefined => {
    if (!colorKey) return undefined;
    const [group, shade] = colorKey.split(".");
    const colorGroup = (COLORS as any)[group];
    if (!colorGroup) return colorKey;
    return colorGroup[shade] || colorGroup;
  };

  const currentBorderColor = (forceErrorMessage || (required && isDirty && (value?.length === 0)) || (required && (value?.length === 0) && submited))
    ? getColorValue(errorColor)
    : isFocused
      ? getColorValue(focusColor)
      : getColorValue(borderColor);

  const getSelectedLabels = () => {
    if (!value || value.length === 0) return "";
    return data
      .filter(item => value.includes(item[valueKey] as any))
      .map(item => String(item[labelKey]))
      .join(", ");
  };

  const getSelected = (item: V) => {
    if (!value || value.length === 0) return undefined;
    return value.includes(item)
  };

  return (
    <div>
      <ConfigProvider
        theme={{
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
          mode="multiple"
          maxTagCount={0}
          maxTagPlaceholder={() => (
            <span className="text-black">
              {getSelectedLabels()}
            </span>
          )}
          showSearch
          placeholder={placeholder}
          value={value || undefined}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(val) => {
            setIsDirty(true)
            onChange(val);
          }}
          optionFilterProp="label"
          style={{
            ...style, cursor: (disabled ? "default" : "pointer"),
          }}
          className="w-full h-[42px] text-black custom-multi-select"
          getPopupContainer={() => document.body}
          allowClear={showClear}
          onClear={() => {
            setIsDirty(true)
            onClear()
          }}
          onOpenChange={onOpen}
        >
          {data.map((item, index) => (
            <Select.Option key={item[valueKey]} value={item[valueKey] as any} label={item[labelKey] as any}>
              {/* <Checkbox checked={getSelected(item[valueKey])} bgColor="#009640" label={item[labelKey]}/> */}
              <div className="w-full pointer-events-none">
                <Checkbox
                  checked={getSelected(item[valueKey] as any)}
                  bgColor="#009640"
                  label={item[labelKey]}
                />
              </div>
            </Select.Option>
          ))}
        </Select>
      </ConfigProvider>

      {((required && isDirty && (value?.length === 0)) || (required && (value?.length === 0) && submited)) && (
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
    </div>
  );
}

export default DropdownMultiple;
