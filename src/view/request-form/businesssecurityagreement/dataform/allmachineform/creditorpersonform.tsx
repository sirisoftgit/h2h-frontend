import React from "react";
import BaseForm from "../../../../..//component/ui/baseform.component";
import InputText from "../../../../../component/ui/inputtext.component";
import Dropdown from "../../../../../component/ui/dropdown.component";
import DatePickerComponent from "../../../../../component/ui/datepicker.component";

export const CreditorPersonForm: React.FC = () => {
  return (
    <>
      <div className="w-[calc(50%-8px)]">
        <BaseForm className="col-span-2" label="สัญชาติ" required>
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="หลักฐานแสดงตัวตน" required>
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ระบุหลักฐานแสดงตัวตนอื่นๆ" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="เลขหลักฐานแสดงตัวตน" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="วันหมดอายุหลักฐานแสดงตัวตน">
          <DatePickerComponent
            pickerType="date"
            placeholder="วันหมดอายุหลักฐานแสดงตัวตน"
            onChange={() => {}}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="คำนำหน้า">
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ชื่อ" required>
          <InputText />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="นามสกุล" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="เลขที่" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="หมู่">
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

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="โทรศัพท์">
          <InputText />
        </BaseForm>
      </div>
    </>
  );
};
