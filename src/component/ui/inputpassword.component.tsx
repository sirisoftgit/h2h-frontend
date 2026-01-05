import { ConfigProvider, Input } from "antd";
import { COLORS } from "../../const/color.const";
import React from "react";

interface IInputPassProps {
  className?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  invalid?: boolean;
  forceErrorMessage?: string;
  errorColor?: string;
  required?: boolean;
  submited?: boolean;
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
  required = false,
  submited = false,
}) => {

  const [isDirty, setIsDirty] = React.useState(false);

  const showRequiredError =
    !!required && (isDirty || !!submited) && !value?.trim();

  const isError = invalid || !!forceErrorMessage || showRequiredError;





  return (
    <ConfigProvider
      theme={{
        components: {
          Input: {
              fontFamily: "IBM Plex Sans Thai, sans-serif",

          },
      },
        token: {
          borderRadius: 4,
          colorPrimary: "#00b96b",

          colorError: getColorValue(errorColor) || "#ff4d4f",
        },
      }}
    >
      <div className="custom-password">
        <Input.Password
          value={value}
          onChange={(e) => {
            setIsDirty(true);
            onChange?.(e.target.value);
          }}
          className={`custom-password border rounded px-3 py-2 bg-white text-black ${className}`}
          placeholder={placeholder}
          visibilityToggle={true}
          status={isError ? "error" : undefined}
          style={{fontFamily: "IBM Plex Sans Thai, sans-serif"}}
        />
        {showRequiredError && !forceErrorMessage && (
          <div
            className="mt-[5px] text-[10px] font-normal"
            style={{ color: getColorValue(errorColor) ,}}
          >
            กรุณากรอกข้อมูล
          </div>
        )}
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
