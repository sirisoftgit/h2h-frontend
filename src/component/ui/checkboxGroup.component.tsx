import React, { useState, useEffect } from "react";

interface CheckboxProps {
  defaultChecked?: boolean;
  bgColor?: string;
  checked?: boolean;
  label?: string;
  onChange?: (checked: boolean) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  label = "",
  bgColor = "",
  onChange,
}) => {

  return (
      <div className="flex items-center gap-2 select-none">
      <input
        id={label}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="w-4 h-4 border-gray-300 rounded focus:ring-[#127e58] cursor-pointer"
        style={{ accentColor: checked ? bgColor : undefined }}
      />
      <label htmlFor={label} className="text-gray-700 text-sm cursor-pointer">
        {label}
      </label>
    </div>
  );
};

export default Checkbox;
