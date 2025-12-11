import BaseForm from "../../component/ui/baseform.component";
import InputText from "../../component/ui/inputtext.component";
import InputDropdown from "../../component/ui/inputdropdown.component";

const PersonalGuarantorForm = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">
       
        <BaseForm label="ประเภทผู้ให้หลักประกัน">
        <InputDropdown 
          options={[
            { label: "บุคคลธรรมดา", value: "personal" },
            { label: "นิติบุคคล", value: "corporate" },
          ]}
          placeholder="บุคคลธรรมดา"
        />
      </BaseForm>

      <BaseForm label="คำนำหน้าชื่อ">
        <InputDropdown 
          options={[
            { label: "นาย", value: "mr" },
            { label: "นาง", value: "mrs" },
            { label: "นางสาว", value: "ms" },
          ]}
          placeholder="เลือกคำนำหน้า"
        />
      </BaseForm>

      <BaseForm required label="ชื่อ">
        <InputText placeholder="ชื่อ" />
      </BaseForm>

      <BaseForm required label="นามสกุล">
        <InputText placeholder="นามสกุล" />
      </BaseForm>

      <BaseForm required label="หมายเลขบัตรประจำตัวประชาชน">
        <InputText placeholder="13 หลัก" maxLength={13} />
      </BaseForm>

      <BaseForm required label="CIF">
        <InputText placeholder="CIF" />
      </BaseForm>

      {/* ที่อยู่ */}
      <BaseForm label="เลขที่">
        <InputText placeholder="เลขที่" />
      </BaseForm>
      <BaseForm label="หมู่ที่">
        <InputText placeholder="หมู่ที่" />
      </BaseForm>
      <BaseForm label="อาคาร">
        <InputText placeholder="อาคาร" />
      </BaseForm>
       <BaseForm label="เลขที่ห้อง">
        <InputText placeholder="เลขที่ห้อง" />
      </BaseForm>
        <BaseForm label="ชั้นที่">
        <InputText placeholder="ชั้นที่" />
      </BaseForm>
        <BaseForm label="หมู่บ้าน">
        <InputText placeholder="หมู่บ้าน" />
      </BaseForm>
       <BaseForm label="ตรอก/ซอย">
        <InputText placeholder="ตรอก/ซอย" />
      </BaseForm>


      <BaseForm label="ถนน">
        <InputText placeholder="ถนน" />
      </BaseForm>

      <BaseForm required label="จังหวัด">
        <InputDropdown options={[]} placeholder="เลือกจังหวัด" />
      </BaseForm>

      <BaseForm required label="อำเภอ/เขต">
        <InputDropdown options={[]} placeholder="เลือกอำเภอ/เขต" />
      </BaseForm>

      <BaseForm required label="ตำบล/แขวง">
        <InputDropdown options={[]} placeholder="เลือกตำบล/แขวง" />
      </BaseForm>

      <BaseForm required label="รหัสไปรษณีย์">
        <InputDropdown options={[]} placeholder="เลือกรหัสไปรษณีย์" />
      </BaseForm>

      <BaseForm required label="โทรศัพท์">
        <InputText placeholder="เบอร์โทร" maxLength={10} />
      </BaseForm>

         <BaseForm required label="สัญชาติ">
        <InputDropdown options={[]} placeholder="เลือกสัญชาติ" />
      </BaseForm>

    </div>
  );
};

export default PersonalGuarantorForm;
