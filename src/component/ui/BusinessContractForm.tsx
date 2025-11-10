import React, { useState } from "react";
import { Form, Row, Col, Button as AntButton } from "antd";
import InputText from "../ui/inputText.component";
import Calendar_Options from "../ui/datepicker.component";
import InputDropdown from "../ui/inputDropdown.component";
import { Button } from "../ui/button.component";
import Checkbox from "../ui/checkboxGroup.component";
import BaseForm from "./baseform.component";

interface IUser1{

}

const BusinessContractForm: React.FC = () => {
  const [form] = Form.useForm<IUser1>();
  const [contractType, setContractType] = useState<string>("");
  const [oneChecked, setOneChecked] = useState<{ ischeck: boolean }>({ ischeck: false });
  const [twoChecked, setTwoChecked] = useState<{ ischeck: boolean }>({ ischeck: true });

  const handleSubmit = (values: IUser1) => {
    console.log(" ส่งข้อมูล BusinessContractForm:", values);
  };

  const handleReset = () => {
    form.resetFields();
    setContractType("");
    console.log(" ล้างข้อมูลฟอร์มแล้ว");
  };
  console.log("twoChecked:", twoChecked);
  console.log("oneChecked:", oneChecked);


  return (
    <BaseForm name="business-contract" onFinish={handleSubmit}>
      {/* แถวแรก */}
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item<IUser1>
            label="ชื่อ"
            name="name"
            rules={[{ required: true, message: "กรุณากรอกชื่อ" }]}
          >
            <InputText placeholder="กรอกชื่อ" required />
          </Form.Item>
        </Col>

        <Col span={12}>
          <Form.Item<IUser1>
            label="จำนวนเงิน"
            name="number"
            rules={[{ required: true, message: "กรุณากรอกจำนวนเงิน" }]}
          >
            <InputText placeholder="กรอกจำนวนเงิน" required />
          </Form.Item>
        </Col>
      </Row>

      {/* วันที่ + ประเภทสัญญา */}
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item<IUser1>
            label="วันที่จัดทำ"
            name="date"
            rules={[{ required: true, message: "กรุณาเลือกวันที่จัดทำ" }]}
          >
            <Calendar_Options pickerType="date" />
          </Form.Item>
        </Col>

        <Col span={12}>
          <Form.Item<IUser1>
            label="ประเภทสัญญา"
            name="Contracttype"
            rules={[{ required: true, message: "กรุณาเลือกประเภทสัญญา" }]}
          >
            <InputDropdown
              placeholder="เลือกประเภทสัญญา"
              options={[
                { value: "สัญญาเงินกู้", label: "สัญญาเงินกู้" },
                { value: "สัญญาธุรกิจ", label: "สัญญาธุรกิจ" },
                { value: "สัญญาค้ำประกัน", label: "สัญญาค้ำประกัน" },
              ]}
              value={contractType}
              onChange={(val) => {
                setContractType(val);
                form.setFieldValue("Contracttype", val);
              }}
              bgColor="white"
              borderColor="green.300"
              focusColor="green.700"
              textColor="gray.800"
            />
          </Form.Item>
        </Col>
      </Row>

      {/*  เพิ่มชื่อได้เรื่อย ๆ */}
      <Form.List name="name1">
        {(fields, { add, remove }) => (
          <>
            <label className="font-semibold mb-2 block">รายชื่อผู้เกี่ยวข้อง :</label>
            {fields.map(({ key, name, ...restField }) => (
              <Row key={key} gutter={8} align="middle" className="mb-2">
                <Col span={20}>
                  <Form.Item
                    {...restField}
                    name={[name, "value"]}
                    rules={[{ required: true, message: "กรุณากรอกชื่อ" }]}
                  >
                    <InputText placeholder="ชื่อผู้เกี่ยวข้อง" />
                  </Form.Item>
                </Col>
                <Col span={4}>
                  <AntButton danger type="link" onClick={() => remove(name)}>
                    ลบ
                  </AntButton>
                </Col>
              </Row>
            ))}

            <AntButton
              type="dashed"
              onClick={() => add()}
              block
              style={{
                borderColor: "#127e58",
                color: "#127e58",
                marginBottom: "16px",
              }}
            >
              + เพิ่มชื่อใหม่
            </AntButton>
          </>
        )}
      </Form.List>

      {/* Checkbox ตัวอย่าง */}
      <Row gutter={16} style={{ marginTop: "16px" }}>
        <Col>
          <Checkbox
            label="เครื่องจักร"
            checked={twoChecked.ischeck}
            onChange={(val) => setTwoChecked({ ischeck: val })}
          />
          <Checkbox
            label="ไม้ยืนต้น"
            checked={oneChecked.ischeck}
            onChange={(val) => setOneChecked({ ischeck: val })}
          />
        </Col>
      </Row>

      {/* ปุ่ม */}
      <Row gutter={16} justify="end" style={{ marginTop: "24px" }}>
        <Col>
          <Button
            text="ล้างข้อมูล"
            bgColor="special.EMERALD_GREEN"
            outline
            iconSrc="/icons/10.svg"
            iconPosition="left"
            onClick={handleReset}
          />
        </Col>
        <Col>
          <Button
            text="บันทึกข้อมูล"
            bgColor="green.600"
            textColor="white"
            iconPosition="left"
            onClick={() => form.submit()}
          />
        </Col>
      </Row>
    </BaseForm>
  );
};

export default BusinessContractForm;
