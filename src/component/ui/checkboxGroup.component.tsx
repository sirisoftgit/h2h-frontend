import React, { useState, useEffect } from "react";

interface CheckboxProps {
  defaultChecked?: boolean;
  bgColor?: string;
  checked?: boolean; // ✅ เพิ่มตัวนี้ไว้ให้รับค่าจากข้างนอก
  label?: string;
  onChange?: (checked: boolean) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({
  defaultChecked = false,
  checked,
  label = "",
  bgColor = "",
  onChange,
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  useEffect(() => {
    if (checked !== undefined) {
      setInternalChecked(checked);
    }
  }, [checked]);

  const handleCheckboxChange = () => {
    const newValue = !internalChecked;
    setInternalChecked(newValue);
    onChange && onChange(newValue);
  };

  return (
    <div
      className="flex items-center gap-2 cursor-pointer select-none"
      onClick={handleCheckboxChange}
    >
      <input
        id={label}
        type="checkbox"
        checked={internalChecked}
        onChange={handleCheckboxChange}
        className="w-4 h-4 border-gray-300 rounded focus:ring-[#127e58] cursor-pointer"
        style={{
          accentColor: internalChecked ? bgColor : undefined, // ใช้ bgColor ตอน checked
        }}
      />
      <label htmlFor={label} className="text-gray-700 text-sm cursor-pointer">
        {label}
      </label>
    </div>
  );
};

export default Checkbox;
