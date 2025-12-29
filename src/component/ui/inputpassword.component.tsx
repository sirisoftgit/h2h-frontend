import { ConfigProvider, Input } from "antd";
import { COLORS } from "../../const/color.const";

interface IInputPassProps {
  className?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  invalid?: boolean;
  forceErrorMessage?: string;
  errorColor?: string;
}

const getColorValue = (colorKey?: string): string | undefined => {
  if (!colorKey) return undefined;
  const [group, shade] = colorKey.split(".");
  const colorGroup = (COLORS as any)[group];
  if (!colorGroup) return colorKey;
  return colorGroup[shade] || colorGroup;
};

const InputPassword: React.FC<IInputPassProps> = ({
  className = "",
  placeholder = "Enter your password",
  value,
  onChange,
  invalid = false,
  errorColor = "RED.600",
  forceErrorMessage,
}) => {
  const isError = invalid || !!forceErrorMessage;

  return (
    <ConfigProvider
      theme={{
        token: {
          borderRadius: 4,
          colorPrimary: "#00b96b",

          colorError: "#ff4d4f",
        },
      }}
    >
      <div className="custom-password">
        <Input.Password
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className={`custom-password border rounded px-3 py-2 bg-white text-black ${className}`}
          placeholder={placeholder}
          visibilityToggle={true}
          status={isError ? "error" : undefined}
        />
        {forceErrorMessage && (
          <div className="mt-[5px] text-[10px] font-normal "
            style={{ color: getColorValue(errorColor) }}>
            {forceErrorMessage}
          </div>
        )}
      </div>
    </ConfigProvider>
  );
};

export default InputPassword;
