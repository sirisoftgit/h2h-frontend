import React from "react";
import BaseForm from "../../../../..//component/ui/baseform.component";
import InputText from "../../../../../component/ui/inputtext.component";
import Dropdown from "../../../../../component/ui/dropdown.component";
import DatePickerComponent from "../../../../../component/ui/datepicker.component";

export const CreditorPersonForm: React.FC = () => {
  return (
    <>
      <div></div>
      <BaseForm className="col-span-2" label="สัญชาติ">
        <Dropdown
          data={[]}
          labelKey="label"
          valueKey="value"
          onChange={() => {}}
        />
      </BaseForm>

      <BaseForm label="หลักฐานแสดงตัวตน">
        <Dropdown
          data={[]}
          labelKey="label"
          valueKey="value"
          onChange={() => {}}
        />
      </BaseForm>

   
        <BaseForm label="ระบุหลักฐานแสดงตัวตน กรณีบัตรอื่นๆ">
          <InputText />
        </BaseForm>
  

     
        <BaseForm label="เลขที่หลักฐานแสดงตัวตน">
          <InputText />
        </BaseForm>
   

 
        <BaseForm label="วันหมดอายุหลักฐานแสดงตัวตน">
          <DatePickerComponent
            pickerType="date"
            placeholder="วันหมดอายุหลักฐานแสดงตัวตน"
            onChange={() => {}}
          />
        </BaseForm>
    

    
        <BaseForm label="คำนำหน้า">
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
   

        <BaseForm label="ชื่อ">
          <InputText />
        </BaseForm>

        <BaseForm label="นามสกุล">
          <InputText />
        </BaseForm>


   
        <BaseForm label="เลขที่">
          <InputText />
        </BaseForm>
  

    
        <BaseForm label="หมู่">
          <InputText />
        </BaseForm>
   

 
        <BaseForm label="อาคาร">
          <InputText />
        </BaseForm>
  

 
        <BaseForm label="เลขที่ห้อง">
          <InputText />
        </BaseForm>
    

   
        <BaseForm label="ชั้น">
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


    
        <BaseForm label="จังหวัด">
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>


   
        <BaseForm label="อำเภอ/เขต">
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>
 

    
        <BaseForm label="ตำบล/แขวง">
          <Dropdown
            data={[]}
            labelKey="label"
            valueKey="value"
            onChange={() => {}}
          />
        </BaseForm>


        <BaseForm label="รหัสไปรษณีย์">
          <InputText />
        </BaseForm>


        <BaseForm label="โทรศัพท์">
          <InputText />
        </BaseForm>

    </>
  );
};
