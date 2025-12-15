import React, { useState } from "react";
import BaseForm from "../../../../../component/ui/baseform.component";
import InputText from "../../../../../component/ui/inputtext.component";
import Dropdown from "../../../../../component/ui/dropdown.component";
import { IAssetItemMachine } from "../../../../../model/request-form/insuranceregistration/assetitem.model";


interface Props {
  value?: IAssetItemMachine | null;
  onChange?: (data: IAssetItemMachine) => void;
}

export const MachineNoRegister: React.FC<Props> = ({onChange,value}) => {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      {/* ================= ข้อมูลเครื่องจักร ================= */}
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ชื่อเครื่องจักร" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]"></div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ยี่ห้อ" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="รุ่น" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ปีผลิต" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="หมายเลขเครื่อง (Serial Number)" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="จำนวนเครื่อง" required>
          <InputText />
        </BaseForm>
      </div>

      {/* ================= มูลค่าหลักประกัน ================= */}

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="มูลค่าหลักประกัน (บาท)" required>
          <InputText />
        </BaseForm>
      </div>

      {/* <div className="w-[calc(50%-8px)]">
        <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)">
          <InputText disabled />
        </BaseForm>
      </div> */}

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="จำนวนเงินได้รับเป็นหลักประกัน (บาท)" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="จำนวนเงินได้รับเป็นหลักประกัน (ตัวอักษร)">
          <InputText disabled />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="หน่วยงานที่ออกเลขทะเบียน" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ประเภทกรรมสิทธิ์">
          <InputText />
        </BaseForm>
      </div>

      {/* ================= ที่ตั้งเครื่องจักร ================= */}
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="เลขที่ตั้งเครื่อง" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="หมู่" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="อาคาร">
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="เลขที่ห้อง">
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ชั้น">
          <InputText />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="หมู่บ้าน">
          <InputText />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ตรอก/ซอย">
          <InputText />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ถนน">
          <InputText />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="จังหวัด" required>
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="อำเภอ/เขต" required>
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ตำบล/แขวง" required>
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="รหัสไปรษณีย์" required>
          <InputText />
        </BaseForm>
      </div>
      {/* ================= ข้อมูลการจดทะเบียน ================= */}
      <div className="w-[calc(50%-8px)]">
        <BaseForm
          label="ประเภทเอกสารอ้างอิง"
          required
        >
          <InputText />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ชนิด/ประเภทเครื่องจักร" required>
          <InputText />
        </BaseForm>
      </div>
    </>
  );
};
