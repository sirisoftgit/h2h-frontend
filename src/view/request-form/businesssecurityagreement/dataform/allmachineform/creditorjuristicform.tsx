"use client";

import React from "react";
import BaseForm from "../../../../../component/ui/baseform.component";
import InputText from "../../../../../component/ui/inputtext.component";
import Dropdown from "../../../../../component/ui/dropdown.component";

export const CreditorJuristicForm: React.FC = () => {
  return (
    <>
      {/* ================= ข้อมูลนิติบุคคล ================= */}
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ประเภทนิติบุคคล" required>
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ระบุประเภทนิติบุคคลอื่นๆ">
          <InputText disabled />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ประเทศหลักฐานแสดงตัวตน" required>
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="เลขทะเบียนนิติบุคคล" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ชื่อนิติบุคคล" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="เลขที่" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="หมู่ที่">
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
        <BaseForm label="ชั้นที่">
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
