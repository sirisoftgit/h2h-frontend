import React, { useState, useEffect } from "react";

interface CheckboxProps {
  defaultChecked?: boolean;
  bgColor?: string;
  checked?: boolean;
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
    onChange?.(newValue);
  };

  return (
    <div className="flex items-center gap-2 select-none">
      <input
        id={label}
        type="checkbox"
        checked={internalChecked}
        onChange={handleCheckboxChange} // ✅ ใช้แค่ตรงนี้
        className="w-4 h-4 border-gray-300 rounded focus:ring-[#127e58] cursor-pointer"
        style={{
          accentColor: internalChecked ? bgColor : undefined,
        }}
      />
      <label htmlFor={label} className="text-gray-700 text-sm cursor-pointer">
        {label}
      </label>
    </div>
  );
};

export default Checkbox;
