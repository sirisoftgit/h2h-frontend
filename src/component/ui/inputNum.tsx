// InputNum.tsx
import { ConfigProvider, InputNumber } from "antd";
import { useState } from "react";
import { InputNumProps } from "../../model/props.model.ts/Input.props";

const InputNum: React.FC<InputNumProps> = ({ value = 0, precision = 2, className = "", }) => {
  const [val, setVal] = useState<number | null>(value);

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
      }}
    >
      <InputNumber
        min={0}
        max={100}
        value={val}
        onChange={(v) => setVal(v)}
        precision={precision}
        step={Math.pow(10, -precision)}
        className={`${className}`}

      />
    </ConfigProvider>
  );
};

export default InputNum;

// __________How to use__________
// use like this
// <InputNum value={4} precision={1} />   !you can use className for improvement

// *value is default number
// *precision is Specify decimal places
