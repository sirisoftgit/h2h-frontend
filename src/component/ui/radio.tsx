import React, { useState } from "react";
import { ConfigProvider, Radio } from "antd";

interface RadioProps {
  valueinput?: string;
  textinput?: string;
}

const RadioButton: React.FC<RadioProps> = ({valueinput,textinput}) => {
  const [value, setValue] = useState("1");

  return (
    <ConfigProvider
      theme={{
        components: {
          Radio: {
            colorPrimary: "#000000", // สี dot ตอนเลือก
            colorBorder: "#000000",   // สีขอบวงกลม
          },
        },
      }}
    >
      <div className="flex gap-6 p-6">
        <Radio.Group
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className=" gap-6"
        >
          <Radio value={valueinput}>{textinput}</Radio>
        </Radio.Group>
      </div>

      <style>
        {`
          /* ขนาดและขอบวงกลม */
          .ant-radio-inner {
            width: 20px !important;
            height: 20px !important;
            border-width: 2px !important;
            background-color: #ffffff !important; /* สีขาวรอบๆ dot */
            border-radius: 50% !important;
          }

          /* จุดตรงกลางตอนเลือก */
          .ant-radio-checked .ant-radio-inner::after {
            width: 10px !important;
            height: 10px !important;
            background-color: #000000 !important; /* dot สีดำ */
            border-radius: 50% !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(29%, 29%) scale(1) !important;
            opacity: 1 !important;
          }

          /* hover ขอบ */
          .ant-radio:hover .ant-radio-inner {
            border-color: #000000 !important;
          }
        `}
      </style>
    </ConfigProvider>
  );
};

export default RadioButton;


//__________How to use__________

// <RadioButton valueinput="1" textinput="Suggestion" />