import React from "react";
import { ConfigProvider, Select } from "antd";

interface GenericSelectProps<T> {
  data: T[]; // ข้อมูล array อะไรก็ได้
  value?: string | number | boolean;
  onChange: (value: string | number | boolean, selected?: T) => void;
  placeholder?: string;
  labelKey: keyof T; // key สำหรับ label
  valueKey: keyof T; // key สำหรับ value
  style?: React.CSSProperties;
  disabled?: boolean;
  onClear?:() => void;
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
  onClear = () =>{}
}: GenericSelectProps<T>) {
  return (
    <div>
      <ConfigProvider
        theme={{
          components: {
            Select: {
              activeBorderColor: "#34D399",
              borderRadius: 8,
              hoverBorderColor: "#34D399",
              activeOutlineColor: "rgba(0, 0, 0, 0)",
              zIndexPopup:2002
            },
          },
        }}
      >
        <Select
        disabled={disabled}
          showSearch
          placeholder={placeholder}
          value={value || undefined}
          onChange={(val) => {
            const selected = data.find((item) => item[valueKey] === val);
            onChange(val, selected);
          }}
          optionFilterProp="children"
          style={{...style, cursor:(disabled?"default":"pointer")}}
          className="w-full h-[42px] text-black"
          getPopupContainer={() => document.body} 
          allowClear
          onClear={()=>onClear()}
        >
          {data.map((item) => (
            <Select.Option key={item[valueKey]} value={item[valueKey]}>
              {item[labelKey]}
            </Select.Option>
          ))}
        </Select>
      </ConfigProvider>
    </div>
  );
}

export default Dropdown;
