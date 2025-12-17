import React, { useEffect, useState } from "react";
import BaseForm from "../../../../../component/ui/baseform.component";
import InputText from "../../../../../component/ui/inputtext.component";
import Dropdown from "../../../../../component/ui/dropdown.component";
import { Button } from "../../../../../component/ui/button.component";
import { PriorityCreditorForm } from "./prioritycreditorform";

import { IAssetItemMachine } from "../../../../../model/request-form/insuranceregistration/assetitem.model";

interface IFormData {
  
}

interface Props {
  value?: IAssetItemMachine | null;
  onChange?: (data: IAssetItemMachine) => void;
}

export const MachineWithRegister: React.FC<Props> = ({ value, onChange }) => {
  const [showForm, setShowForm] = useState(false);

  const [formData,setFormData] = useState<IAssetItemMachine>({})

  useEffect(()=>{
      setFormData(value??{})
  },[])
  console.log(value?.machineName);
  return (
    <>
      {/* ================= ข้อมูลเครื่องจักร ================= */}
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="ชื่อเครื่องจักร" required>
          <InputText />
        </BaseForm>
      </div>

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="เลขทะเบียนเครื่องจักร" required>
          <InputText disabled />
        </BaseForm>
      </div>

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

      <div className="w-[calc(50%-8px)]">
        <BaseForm label="มูลค่าหลักประกัน (ตัวอักษร)">
          <InputText disabled />
        </BaseForm>
      </div>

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
          label="เลขที่หนังสือสำคัญแสดงการจดทะเบียนเครื่องจักร (ร.2/1)"
          required
        >
          <InputText />
        </BaseForm>
      </div>
      <div className="w-[calc(50%-8px)]">
        <BaseForm label="วันที่จดทะเบียนเครื่องจักร">
          <InputText disabled />
        </BaseForm>
      </div>

      <div className="w-[calc(100%-8px)]"></div>
      <div className="w-[calc(50%-8px)] flex items-center gap-2">
        <label>เจ้าหนี้บุริมสิทธิรายอื่น</label>
        <div>
          <div>
            {!showForm && (
              <div className="w-[120px] h-[40px]">
                <Button
                  text="เพิ่มเจ้าหนี้"
                  outline
                  onClick={() => setShowForm(true)}
                />
              </div>
            )}
            {showForm && (
              <>
                <div className="w-[43px] h-[34px]">
                  <Button
                    outline
                    bgColor="red"
                    iconSrc="/icons/delete.svg"
                    onClick={() => setShowForm(false)}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="w-[calc(50%-8px)]"></div>
      {showForm && <PriorityCreditorForm />}
    </>
  );
};
