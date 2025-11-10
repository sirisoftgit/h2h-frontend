import { Button, Form, Input } from "antd";
import { Dropdown, InputNumber, InputText } from "../../../component/ui";
import SearchPanel from "../../../component/ui/searchPanel.component";
import BaseForm from "../../../component/ui/BaseForm";
import { useState } from "react";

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

      <BaseForm<UserFormValues>
        name="userForm"
        onFinish={(values) => {
          console.log("Form submitted:", values);
        }}
      >
        <Form.Item
          name="name"
          rules={[{ required: true, message: "กรุณากรอกชื่อ" }]}
        >
          <Dropdown
            name="role"
            options={roleOptions}
            required
            value={role}
            onChange={handleChange}
            bgColor="#009640"
            borderColor="black.200"
            focusColor="green.600"
            textColor="#fff"
          />
        </Form.Item>
      </BaseForm>
    </div>
  );
};

export default RoleForm;
