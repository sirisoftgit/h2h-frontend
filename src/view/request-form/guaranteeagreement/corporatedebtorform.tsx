import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import InputDropdown from "../../../component/ui/inputdropdown.component";
import DatePicker from "../../../component/ui/datepicker.component";
import { useState } from "react";

const CorporateDebtorForm = () => {
  const [regisDate, setRegisDate] = useState("");

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">

      {/* ประเภทผู้ให้หลักประกัน */}
      <BaseForm label="ประเภทลูกหนี้">
        <InputText value="นิติบุคคล" disabled />
      </BaseForm>

      <BaseForm label="ประเภทนิติบุคคลย่อย">
        {/* <InputDropdown options={[]} placeholder="ประเภทนิติบุคคลย่อย" disabled /> */}
      </BaseForm>

      {/* ประเภทนิติบุคคล */}
      <BaseForm label="ประเภทนิติบุคคล *">
        <InputDropdown
          options={[
            { label: "บริษัทจำกัด", value: "coLtd" },
            { label: "ห้างหุ้นส่วนจำกัด", value: "lp" },
            { label: "มูลนิธิ", value: "foundation" },
          ]}
          placeholder="เลือกประเภทนิติบุคคล"
        />
      </BaseForm>

      {/* ชื่อบริษัท */}
      <BaseForm label="ชื่อลูกหนี้นิติบุคคล *">
        <InputText placeholder="ชื่อบริษัท" />
      </BaseForm>

      {/* เลขทะเบียนนิติบุคคล */}
      <BaseForm label="เลขทะเบียนนิติบุคคล *">
        <InputText placeholder="เลขทะเบียน 13 หลัก" maxLength={13} />
      </BaseForm>

      {/* วันที่จดทะเบียน */}
      <BaseForm label="วันที่จดทะเบียน *">
        <DatePicker
          pickerType="date"
          onChange={(d, str) => setRegisDate(str as string)}
          placeholder="เลือกวันที่"
        />
      </BaseForm>

      {/* ---------------------- ที่อยู่ลูกหนี้ ---------------------- */}

      <BaseForm label="เลขที่ *">
        <InputText placeholder="เลขที่" />
      </BaseForm>

      <BaseForm label="หมู่ที่ *">
        <InputText placeholder="-" />
      </BaseForm>

      <BaseForm label="อาคาร">
        <InputText placeholder="-" />
      </BaseForm>

      <BaseForm label="เลขที่ห้อง">
        <InputText placeholder="-" />
      </BaseForm>

      <BaseForm label="ชั้นที่">
        <InputText placeholder="-" />
      </BaseForm>

      <BaseForm label="หมู่บ้าน">
        <InputText placeholder="-" />
      </BaseForm>

      <BaseForm label="ตรอก/ซอย">
        <InputText placeholder="-" />
      </BaseForm>

      <BaseForm label="ถนน">
        <InputText placeholder="พหลโยธิน" />
      </BaseForm>

      {/* จังหวัด */}
      <BaseForm label="จังหวัด *">
        <InputDropdown
          options={[{ label: "กรุงเทพมหานคร", value: "bkk" }]}
          placeholder="เลือกจังหวัด"
        />
      </BaseForm>

      {/* อำเภอ */}
      <BaseForm label="อำเภอ/เขต *">
        <InputDropdown
          options={[{ label: "จตุจักร", value: "jj" }]}
          placeholder="เลือกอำเภอ"
        />
      </BaseForm>

      {/* ตำบล */}
      <BaseForm label="ตำบล/แขวง *">
        <InputDropdown
          options={[{ label: "เสนานิคม", value: "sn" }]}
          placeholder="เลือกตำบล"
        />
      </BaseForm>

      {/* Zip */}
      <BaseForm label="รหัสไปรษณีย์ *">
        <InputDropdown
          options={[{ label: "10900", value: "10900" }]}
          placeholder="เลือกไปรษณีย์"
        />
      </BaseForm>

      {/* เบอร์โทร */}
      <BaseForm label="โทรศัพท์สำนักงาน *">
        <InputText placeholder="เบอร์โทร" maxLength={10} />
      </BaseForm>

      {/* ประเทศ */}
      <BaseForm label="ประเทศ *">
        <InputDropdown
          options={[{ label: "ไทย", value: "th" }]}
          placeholder="ไทย"
        />
      </BaseForm>

    </div>
  );
};

export default CorporateDebtorForm;
