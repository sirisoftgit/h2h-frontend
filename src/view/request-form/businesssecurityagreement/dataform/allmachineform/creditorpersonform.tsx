import React from "react";
import BaseForm from "../../../../..//component/ui/baseform.component";
import InputText from "../../../../../component/ui/inputtext.component";
import Dropdown from "../../../../../component/ui/dropdown.component";
import DatePickerComponent from "../../../../../component/ui/datepicker.component";

export const CreditorPersonForm: React.FC = () => {
  return (
    <>
      <div className="w-[calc(50%-8px)]">
        <BaseForm className="col-span-2" label="สัญชาติ" >
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="หลักฐานแสดงตัวตน" >
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ระบุหลักฐานแสดงตัวตนอื่นๆ" >
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="เลขหลักฐานแสดงตัวตน" >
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
        <BaseForm label="ชื่อ" >
          <InputText />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="นามสกุล" >
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="เลขที่" >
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
        <BaseForm label="จังหวัด" >
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="อำเภอ/เขต" >
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ตำบล/แขวง" >
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="รหัสไปรษณีย์" >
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
