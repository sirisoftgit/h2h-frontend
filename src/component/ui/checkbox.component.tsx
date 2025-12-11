import { COLORS } from "../../const/color.const";

interface ICheckboxProps {
  defaultChecked?: boolean;
  bgColor?: string;
  bgColorDisabled?: string;
  checked?: boolean;
  label?: string;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}

const Checkbox: React.FC<ICheckboxProps> = ({
  checked,
  label = "",
  bgColor = `${COLORS.SPECIAL.OCEAN_BLUE}`,
  bgColorDisabled = `${COLORS.BLACK[400]}`,
  disabled,
  onChange,
}) => {
  return (
    <div className="flex items-center gap-2 select-none">
      <label className="inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
          className="hidden"
        />
        <span
          className={`w-[22px] h-[22px] rounded flex items-center justify-center 
      ${checked ? "" : "border-[2px] border-gray-300"}`}
           style={{
            backgroundColor: disabled
              ? bgColorDisabled
              : checked
              ? bgColor
              : "#ffffff",
          }}
        >
          {checked && (
            <img src="/icons/checkbox.svg" alt="Checked" className="w-3 h-3" />
          )}
        </span>
        <span className="ml-2 text-gray-700 text-sm">{label}</span>
      </label>
    </div>
  );
};

export default Checkbox;
