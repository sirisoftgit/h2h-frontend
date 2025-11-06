// InputNum.tsx
import { ConfigProvider, Tag } from "antd";

interface ChipcompoProps {
  children?: React.ReactNode; // ข้อความหรือ element ข้างใน Tag
  className?: string;
  bgColor?: string;
  textColor?: string;
}

const Chip: React.FC<ChipcompoProps> = ({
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

// __________How to use__________
// example
//<Chip bgColor="#F6F193" textColor="#888325" className="px-4 py-1" > รอดำเนินการ </Chip>
