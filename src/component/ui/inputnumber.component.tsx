// InputNum.tsx
import { ConfigProvider, InputNumber } from "antd";


interface IInputNumProps {
  value?: number | null;    
  precision?: number;
  className?: string;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

const NumberInput: React.FC<IInputNumProps> = ({ value = 0, precision = 2, className = "",onChange, disabled= false }) => {


  const handleChange = (v: number | null) => {
    if (onChange) onChange(v);
  };
  
  return (
    <ConfigProvider
      theme={{
        components: {
          InputNumber: {
            borderRadius: 4,
            colorPrimary: "#00b96b",
            activeBorderColor:"#00b96b",
            handleHoverColor: "#00b96b",
            hoverBorderColor: "#00b96b"
          },
        },
        token: {
          colorTextDisabled: "#000"
        },
      }}
    >
      <InputNumber
        min={0}
        max={10000}
        value={value}
        onChange={handleChange}
        precision={precision}
        step={Math.pow(10, -precision)}
        className={`${className}`}
        disabled={disabled}

      />
    </ConfigProvider>
  );  
};

export default NumberInput;

//disabled ทำเพิ่ม ได้แล้ว
