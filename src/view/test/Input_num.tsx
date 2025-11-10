import { useState } from "react";
import {
  Button,
  CardComponent,
  IconButton,
  InputNumber,
  InputPassword,
  PopupConfirm,
  RadioButton,
} from "../../component/ui";

const InputPage: React.FC = () => {
  const [valueA, setValueA] = useState<{
    numberHere: {
      value: number;
    };
  }>({
    numberHere: {
      value: 0,
    },
  });
  const [valueB, setValueB] = useState<{
    numberHere: {
      value: number;
    };
  }>({
    numberHere: {
      value: 0,
    },
  });
  const [password, setPassword] = useState("");

  const handleChangeRadio = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("เลือdก Group:", e.target.name, "value:", e.target.value);
  };

  const handleChangeCard = () => {
    console.log("Card Active!");
  };

  const data = {
    totalOrders: "1500", // เปลี่ยนเป็น string
    todaySales: "3000",
    newUsers: "6500",
    ex1: "Val_A",
    ex2: "Val_B",
    ex3: "Val_ก",
    ex4: "Val_ข",
    ex5: "5",
  };
  return (
    <div className="mt-5">
      <InputNumber
        value={valueA.numberHere.value}
        precision={1}
        disabled
        onChange={(v) => {
          console.log("ค่าที่ได้จาก Numb_A:", v);
          setValueA({ numberHere: { value: v ?? 0 } });
        }}
      />
      <InputNumber
        value={valueB.numberHere.value}
        precision={1}
        onChange={(v) => {
          console.log("ค่าที่ได้จาก Numb_B:", v);
          setValueB({ numberHere: { value: v ?? 0 } });
        }}
      />
      <InputPassword
        value={password}
        onChange={(v) => {
          console.log("รหัสผ่านที่กรอก:", v);
          setPassword(v);
        }}
        placeholder="กรอกรหัสผ่าน"
        className="w-64"
      />

      <div className="flex gap-6 mt-5">
        <div className="w-[200px]">
          <CardComponent
            title={"รายการทั้งหมด"}
            value={Number(data.newUsers)}
            bgColor="#E5FFF7"
            activeBorderColor="#00FDAF"
            iconPath="/icons/BlockOutlined.svg"
            onChange={handleChangeCard}
          />
        </div>

        <div className="w-[200px]">
          <CardComponent
            title={"ดำเนินการแล้วเสร็จ"}
            value={Number(data.todaySales)}
            bgColor="#DEE2E6"
            activeBorderColor="#93979aff"
            iconPath="/icons/Clock.svg"
            onChange={handleChangeCard}
          />
        </div>
        <div className="w-[200px]">
          <CardComponent
            title={"กำลังดำเนินการ"}
            value={Number(data.totalOrders)}
            bgColor="#FEF5D5"
            activeBorderColor="#e1cc81ff"
            iconPath="/icons/InProgress.svg"
            onChange={handleChangeCard}
          />
        </div>
      </div>

      <div className="flex gap-6 p-6">
        <RadioButton
          name="G1"
          value={data.ex1}
          label="A"
          onChange={handleChangeRadio}
        />
        <RadioButton
          name="G1"
          value={data.ex2}
          label="B"
          onChange={handleChangeRadio}
        />
        <RadioButton
          name="G2"
          value={data.ex3}
          label="ก"
          onChange={handleChangeRadio}
        />
        <RadioButton
          name="G2"
          value={data.ex4}
          label="ข"
          onChange={handleChangeRadio}
        />
      </div>

      <PopupConfirm
        header="ยืนยันการบันทึกแนบไฟล์สัญญาหลักประกัน"
        body="ต้องการบันทึกแนบไฟล์สัญญาหลักประกันใช่หรือไม่"
        toast="บันทึกร่างสัญญาหลักประกันเรียบร้อย"
      />

      {/* <Button
        iconSrc="/icons/delete.svg"
        borderColor="#FF0000"
        outline={true}
        iconSize={2}
      /> */}

      <Button
        text="ลบข้อมูล"
        bgColor="red.500"
        textColor="white"
        iconSrc="icons/add.svg"
        iconPosition="left"
        onClick={() => {
          console.log("🗑️ กำลังลบข้อมูล...");
        }}
      />
    </div>
  );
};

export default InputPage;
