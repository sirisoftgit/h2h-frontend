import { ConfigProvider, Input } from "antd";

interface IInputPassProps {
  className?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

const InputPassword: React.FC<IInputPassProps> = ({
  className = "",
  placeholder = "Enter your password",
  value,
  onChange,
}) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          borderRadius: 4,
          colorPrimary: "#00b96b",
        },
      }}
    >
      <div className="custom-password">
        <Input.Password
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className={`custom-password border border-black rounded px-3 py-2 bg-white text-black ${className}`}
          placeholder={placeholder}
          visibilityToggle={true}
        />
      </div>
    </ConfigProvider>
  );
};

export default InputPassword;
