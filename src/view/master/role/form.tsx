import { Button, Form, Input } from "antd";
import { Dropdown, InputNumber, InputText } from "../../../component/ui";
import SearchPanel from "../../../component/ui/searchPanel.component";
import { useState } from "react";
import BaseForm from "../../../component/ui/BaseForm";

const RoleForm: React.FC = () => {
  interface UserFormValues {
    name: string;
    email: string;
    phone?: string;
  }

  const [role, setRole] = useState("");

  const roleOptions = [
    { value: "admin", label: "ผู้ดูแลระบบ" },
    { value: "teacher", label: "คุณครู" },
    { value: "student", label: "นักเรียน" },
  ];

  const handleChange = (value: string) => {
    setRole(value);
    console.log("เลือก:", value);
  };

  return (
    <div className="p-6">
      <h2 className="text-left">เพิ่มบทบาท</h2>
      <div className="flex">
        <SearchPanel width="max-w-lg">
          <InputText />
          <InputText />
          <InputText />
        </SearchPanel>
      </div>

      <BaseForm name="Permission Management" labels="บทบาท" required>
        <InputText placeholder="กรอกชื่อบทบาท" />
      </BaseForm>
    </div>
  );
};

export default RoleForm;
