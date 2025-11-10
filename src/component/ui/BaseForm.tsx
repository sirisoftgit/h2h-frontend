// ✅ BaseForm.tsx (เวอร์ชันรองรับ generic)
import React from "react";
import { Form } from "antd";

interface BaseFormProps<T = Record<string, unknown>> {
  name: string;
  onFinish?: (values: T) => void;
  children: React.ReactNode;
}

const BaseForm = <T,>({ name, onFinish, children }: BaseFormProps<T>) => {
  const [form] = Form.useForm();
  return (
    <Form
      form={form}
      layout="vertical"
      name={name}
      onFinish={onFinish}
      className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 mt-2"
    >
      {children}
    </Form>
  );
};

export default BaseForm;
