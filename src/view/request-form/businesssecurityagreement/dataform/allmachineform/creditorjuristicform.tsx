"use client";

import React from "react";
import BaseForm from "../../../../../component/ui/baseform.component";
import InputText from "../../../../../component/ui/inputtext.component";
import Dropdown from "../../../../../component/ui/dropdown.component";

export const CreditorJuristicForm: React.FC = () => {
  return (
    <>
      {/* ================= ข้อมูลนิติบุคคล ================= */}
      <div></div>

        <BaseForm label="ประเภทนิติบุคคล" >
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>


 
        <BaseForm label="ระบุประเภทนิติบุคคลอื่นๆ">
          <InputText disabled />
        </BaseForm>


        <BaseForm label="ประเภทหลักฐานแสดงตัวตน" >
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
   


        <BaseForm label="เลขทะเบียนนิติบุคคล" >
          <InputText />
        </BaseForm>



        <BaseForm label="ชื่อนิติบุคคล" >
          <InputText />
        </BaseForm>


  
        <BaseForm label="เลขที่" >
          <InputText />
        </BaseForm>



        <BaseForm label="หมู่ที่">
          <InputText />
        </BaseForm>
 

  
        <BaseForm label="อาคาร">
          <InputText />
        </BaseForm>
      


        <BaseForm label="เลขที่ห้อง">
          <InputText />
        </BaseForm>



        <BaseForm label="ชั้นที่">
          <InputText />
        </BaseForm>


        <BaseForm label="หมู่บ้าน">
          <InputText />
        </BaseForm>
 

        <BaseForm label="ตรอก/ซอย">
          <InputText />
        </BaseForm>


        <BaseForm label="ถนน">
          <InputText />
        </BaseForm>

        <BaseForm label="จังหวัด" >
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>

        <BaseForm label="อำเภอ/เขต" >
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>

        <BaseForm label="ตำบล/แขวง" >
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>

        <BaseForm label="รหัสไปรษณีย์" >
          <InputText />
        </BaseForm>

        <BaseForm label="โทรศัพท์">
          <InputText />
        </BaseForm>
    </>
  );
};
