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
    <>
      <style>
        {`
          /* เปลี่ยนสี icon ตาเป็นเขียว */
          .custom-password .ant-input-password-icon > svg {
            color: green !important;
          }
          .custom-password .ant-input-password-icon:hover > svg {
            color: green !important;
          }
        `}
      </style>

      <ConfigProvider
        theme={{
          token: {
            borderRadius: 4,
            colorPrimary: "#00b96b",
          },
        }}
      >
        <Input.Password
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className={`custom-password border border-gray-400 rounded px-3 py-2 bg-white text-black ${className}`}
          placeholder={placeholder}
          visibilityToggle={true}
        />
      </ConfigProvider>
    </>
  );
};

export default InputPassword;

//_________How to use_________

// <InputPass />   !you can use className for improvement
