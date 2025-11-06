import { useState } from "react";
import InputNumber from "../../component/ui/inputnumber.component";
import InputPassword from "../../component/ui/inputpassword.component";
import { BlockOutlined, CheckCircleOutlined } from "@ant-design/icons";
import Cardcompo from "../../component/ui/card.component";
import RadioButton from "../../component/ui/radio";

const InputPage: React.FC = () => {
  const [valueA, setValueA] = useState<{
    numberHere:{
        value:number
    }
  }>({
    numberHere:{
        value:0
    }
  });
  const [valueB, setValueB] = useState<number | null>(null);
  const [password, setPassword] = useState("");
  const [selected, setSelected] = useState("1");

const handleChangeRadio = (value: string, label: string) => {
  console.log(`ค่าที่เลือกคือ: ${label} (ค่า: ${value})`);
  setSelected(value);
};

  const data = {
    totalOrders: 120,   // เปลี่ยนเป็น string
    todaySales: 9850,
    newUsers: 1500,
    ex1: "1",
    ex2: "2",
    ex3: "3",
    ex4: "4",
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
          setValueA({numberHere: {value: v ?? 0} });
        }}
      />
      <InputNumber
        value={valueB}
        precision={1}
        onChange={(v) => {
          console.log("ค่าที่ได้จาก Numb_B:", v);
          setValueB(v);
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
        <Cardcompo
          title={"รายการทั้งหมด"}
          value={data.newUsers}
          textColor="#000000ff"
          bgColor="#fff"
          focusColor="#4A9B4C"
          focusTextColor="#fff"
          icon={<BlockOutlined />}
        />
        <Cardcompo
          title={"ดำเนินการแล้วเสร็จ"}
          value={data.todaySales}
          textColor="#3BAE47"
          bgColor="#fff"
          focusColor="#4A9B4C"
          focusTextColor="#fff"
          icon={<CheckCircleOutlined />}
        />
      </div>

      <div className="flex gap-6 p-6">
        <RadioButton
          value={data.ex1}
          label="A"
          checked={selected === data.ex1}
          onChange={handleChangeRadio}
        />
        <RadioButton
          value={data.ex2}
          label="B"
          checked={selected === data.ex2}
          onChange={handleChangeRadio}
        />
        <RadioButton
          value={data.ex3}
          label="C"
          checked={selected === data.ex3}
          onChange={handleChangeRadio}
        />

      </div>
    </div>
  );
};

export default InputPage;

