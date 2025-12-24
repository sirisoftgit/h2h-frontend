import { ConfigProvider, Radio, RadioChangeEvent } from "antd";

interface SingleRadioProps {
    id?: string;
    value: string | number | undefined;
    label?: string;
    selectedValue: string | number | undefined;
    disabled?: boolean;
    onChange: (e: RadioChangeEvent) => void;
}

const SingleRadio: React.FC<SingleRadioProps> = ({
    id,
    value,
    label = undefined,
    selectedValue,
    disabled,
    onChange,
}) => {
    return (
        <ConfigProvider
            theme={{
                components: {
                    Radio: {
                        colorPrimary: "#343A40",
                        colorBorder: "#343A40",
                    },
                },
            }}
        >
            <div className="flex items-center mb-2">
                {
                    label ? <Radio
                        id={id}
                        value={value}
                        checked={selectedValue === value}
                        disabled={disabled}
                        onChange={onChange}
                        className="sr-radio"
                    >
                        {label}
                    </Radio> : <Radio
                        id={id}
                        value={value}
                        checked={selectedValue === value}
                        disabled={disabled}
                        onChange={onChange}
                        className="sr-radio"
                    />
                }
            </div>

            <style>
                {`
 
        .sr-radio .ant-radio-inner {
            width: 16px !important;
            height: 16px !important;
            border-width: 1.45px !important;
            border-color: #343A40 !important;
            background: transparent !important;
            box-shadow: none !important;
            position: relative !important;
          }

        
          .sr-radio .ant-radio-inner::after {
            content: "" !important;
            width: 8px !important;
            height: 8px !important;
            background-color: #343A40 !important;
            border-radius: 50% !important;

            position: absolute !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;

            opacity: 0 !important; 
            margin: 0 !important;
          }

  
          .sr-radio .ant-radio-checked .ant-radio-inner::after {
            opacity: 1 !important;
          }

          .sr-radio .ant-radio-checked .ant-radio-inner {
            border-color: #343A40 !important;
          }


         .sr-radio.ant-radio-wrapper-disabled .ant-radio .ant-radio-inner {
          width: 16px !important;
          height: 16px !important;
          border: none !important;
          background-color: #D3D9DF !important;
         }


        .sr-radio.ant-radio-wrapper-disabled .ant-radio .ant-radio-inner::after {
         opacity: 0 !important;
        }

        .sr-radio.ant-radio-wrapper-disabled .ant-radio-checked .ant-radio-inner::after {
            opacity: 1 !important;
          }

        .sr-radio.ant-radio-wrapper-disabled {
         color: #000000 !important; 
         opacity: 1 !important;
       }


       .sr-radio.ant-radio-wrapper-disabled .ant-radio + * {
        color: inherit !important;
       opacity: 1 !important;

       
}
  
`}
            </style>
        </ConfigProvider>
    );
};

export default SingleRadio;
