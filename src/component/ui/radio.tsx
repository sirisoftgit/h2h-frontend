import React from "react";

interface RadioButtonProps {
  value: string;
  label: string;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (value: string, label: string) => void;
}

const RadioButton: React.FC<RadioButtonProps> = ({
  value,
  label,
  checked = false,
  disabled = false,
  onChange,
}) => {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">

      <input
        type="radio"
        value={value}
        checked={checked}
        disabled = {disabled}
        onChange={() => onChange && onChange(value, label)}
      />
      <span className="text-base">{label}</span>
    </label>
  );
};

export default RadioButton;


//disabled ทำเพิ่ม  ได้แล้ว

// radio แยกกลุ่มกัน แบบ ไม่ใช้ logic