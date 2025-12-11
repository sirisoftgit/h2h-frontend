import { useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import InputText from "../../component/ui/inputtext.component";
import InputDropdown from "../../component/ui/inputdropdown.component";
import DatePicker from "../../component/ui/datepicker.component";
import DataTable from "../../component/ui/datatable.component";
import { Button } from "../../component/ui/button.component";

const CorporateGuarantorForm = () => {
  const [openDate, setOpenDate] = useState("");

  /* --------------------------- ผู้มีอำนาจลงนาม ---------------------------- */
  const [authorizedPersons, setAuthorizedPersons] = useState<
    { id: string; name: string }[]
  >([]);

  const handleAddPerson = () => {
    const name = prompt("กรุณากรอกชื่อผู้มีอำนาจลงนาม");
    if (!name) return;

    setAuthorizedPersons((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name },
    ]);
  };

  const handleDeletePerson = (id: string) => {
    setAuthorizedPersons((prev) => prev.filter((p) => p.id !== id));
  };

  const columns = [
    {
      header: "ชื่อผู้มีอำนาจลงนาม",
      key: "name",
      width: "100%",
    },
    {
      header: "จัดการ",
      key: "action",
      width: "80px",
      render: (row: any) => (
        <Button
          bgColor="RED.500"
          iconSrc="/icons/delete.svg"
          className="!w-[40px] !h-[40px]"
          onClick={() => handleDeletePerson(row.id)}
        />
      ),
    },
  ];

  const tableData = authorizedPersons.map((p) => ({
    ...p,
    action: "",
  }));

  /* ------------------------------- UI Render ------------------------------- */

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">

      {/* ประเภทนิติบุคคล */}
      <BaseForm label="ประเภทผู้ให้หลักประกัน">
        <InputText value="นิติบุคคล" disabled />
      </BaseForm>

      <BaseForm label="ประเภทนิติบุคคลย่อย">
        <InputDropdown options={[]} placeholder="ประเภทนิติบุคคลย่อย" />
      </BaseForm>

      <BaseForm label="ประเภทนิติบุคคล *">
        <InputDropdown
          options={[
            { label: "หจก", value: "lp" },
            { label: "บริษัทจำกัด", value: "coLtd" },
            { label: "มูลนิธิ", value: "foundation" },
          ]}
          placeholder="เลือกประเภทนิติบุคคล"
        />
      </BaseForm>

      {/* ชื่อนิติบุคคล */}
      <BaseForm label="ชื่อนิติบุคคล *">
        <InputText placeholder="บริษัทวินสตัฟท์" />
      </BaseForm>

      {/* ผู้มีอำนาจลงนาม */}
      <div className="col-span-2">
        <div className="flex justify-between items-center mb-2">
          <label className="font-medium">ชื่อผู้มีอำนาจลงนาม *</label>
          <Button
            text="เพิ่ม"
            bgColor="#4CAF50"
            textColor="white"
            className="!w-[65px] !h-[36px]"
            onClick={handleAddPerson}
          />
        </div>

        <DataTable
          data={tableData}
          columns={columns}
          showAdd={false}
          showPagging={false}
          showAction={false}
          header=""   // ซ่อน header table
        />
      </div>

      {/* CIF */}
      <BaseForm label="CIF *">
        <InputText value="123456790125679012" disabled />
      </BaseForm>

      {/* ที่อยู่ */}
      <BaseForm label="เลขที่ *">
        <InputText placeholder="2346" />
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
          options={[
            { label: "กรุงเทพมหานคร", value: "bkk" },
          ]}
          placeholder="เลือกจังหวัด"
        />
      </BaseForm>

      {/* อำเภอ */}
      <BaseForm label="อำเภอ/เขต *">
        <InputDropdown
          options={[
            { label: "จตุจักร", value: "jj" },
          ]}
          placeholder="เลือกอำเภอ"
        />
      </BaseForm>

      {/* ตำบล */}
      <BaseForm label="ตำบล/แขวง *">
        <InputDropdown
          options={[
            { label: "เสนานิคม", value: "sn" },
          ]}
          placeholder="เลือกตำบล/แขวง"
        />
      </BaseForm>

      {/* zip */}
      <BaseForm label="รหัสไปรษณีย์ *">
        <InputDropdown
          options={[
            { label: "10900", value: "10900" },
          ]}
          placeholder="เลือกรหัสไปรษณีย์"
        />
      </BaseForm>

      {/* เบอร์ทำงาน */}
      <BaseForm label="โทรศัพท์ (ที่ทำงาน) *">
        <InputText placeholder="0934236542" maxLength={10} />
      </BaseForm>

      {/* เลขทะเบียนนิติบุคคล (ล่าง) */}
      <BaseForm label="เลขทะเบียนนิติบุคคล *">
        <InputText placeholder="15423624156325" />
      </BaseForm>

      {/* ประเทศ */}
      <BaseForm label="ประเทศ *">
        <InputDropdown
          options={[
            { label: "ไทย", value: "th" },
          ]}
          placeholder="ไทย"
        />
      </BaseForm>

    </div>
  );
};

export default CorporateGuarantorForm;
