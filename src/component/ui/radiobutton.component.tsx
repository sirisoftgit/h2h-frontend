import { ConfigProvider, Radio, RadioChangeEvent } from "antd";

interface SingleRadioProps {
  id?: string;
  value: string;
  label: string;
  selectedValue: string;
 onChange: (e: RadioChangeEvent) => void;

}

const SingleRadio: React.FC<SingleRadioProps> = ({
  id,
  value,
  label,
  selectedValue,
  onChange
}) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Radio: {
            // กำหนดสีหลักและสีขอบเป็นสีดำ
            colorPrimary: "#000000",
            colorBorder: "#000000",
          },
        },
      }}
    >
      <div className="flex items-center mb-2">
        <Radio
          id={id}
          value={value}
          checked={selectedValue === value}
          onChange={onChange}
        >
          {label}
        </Radio>
      </div>

      {/* styling */}
      <style>
        {`
          // กำหนดขนาดวงกลมหลัก
          .ant-radio-inner {
            width: 20px !important;
            height: 20px !important;
            border-width: 2px !important;
            background-color: #ffffff !important;
          }

        
          .ant-radio-checked .ant-radio-inner::after {
            width: 10px !important;
            height: 10px !important;
            background-color: #000000 !important; 
            border-radius: 50%;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) scale(1) !important;
          }
        `}
      </style>
    </ConfigProvider>
  );
};

export default SingleRadio;