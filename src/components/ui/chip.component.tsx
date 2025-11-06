import { ConfigProvider, Tag } from "antd";

interface IChipComponentProps {
  children?: React.ReactNode; 
  className?: string;
  bgColor?: string;
  textColor?: string;
}

const Chip: React.FC<IChipComponentProps> = ({
  children,
  bgColor,
  textColor,
  className = "",
}) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Tag: {
            defaultBg: bgColor,
            defaultColor: textColor,
          },
        },
      }}
    >
      <Tag className={`rounded-lg ${className}`}>{children}</Tag>
    </ConfigProvider>
  );
};

export default Chip;
