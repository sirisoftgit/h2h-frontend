import React from "react";

interface IRadioButtonProps {
  name: string;
  value: string;
  label: string;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const RadioButton: React.FC<IRadioButtonProps> = ({
  name,
  value,
  label,
  disabled = false,
  onChange,
}) => {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input
        name={name}
        type="radio"
        value={value}
        disabled={disabled}
        onChange={onChange}
        className="scale-125 accent-black cursor-pointer"
      />
      <span className="text-base">{label}</span>
    </label>
  );
};

export default RadioButton;


/*  How to use RadioButton

<div className="flex gap-6 p-6">
          <RadioButton
            name="G1"          <-- name of Group
            value={data.ex1}
            label="A"
            disabled          <-- can use disabled
            onChange={handleChangeRadio}
          />
          <RadioButton
            name="G1"
            value={data.ex2}
            label="B"
            onChange={handleChangeRadio}
          />
          <RadioButton
            name="G2"
            value={data.ex3}
            label="ก"
            onChange={handleChangeRadio}
          />
          <RadioButton
            name="G2"
            value={data.ex4}
            label="ข"
            onChange={handleChangeRadio}
          />
</div>
*/
