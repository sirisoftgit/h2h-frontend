import { useState } from "react";
import { BaseForm, Panel } from "../../../component/ui";

const RoleForm: React.FC = () => {
  const [panelStates, setPanelStates] = useState<Record<string, boolean>>({});

  const handleCheckChange = (name: string, value: boolean) => {
    setPanelStates((prev) => ({ ...prev, [name]: value }));
    console.log(`Panel "${name}" checked = ${value}`);
  };

  return (
    <div className="px-2">
      <h2 className="text-left">เพิ่มบทบาท</h2>

      {/* wrapper สำหรับ scroll horizontal */}
      <div className="overflow-x-auto">
        <div className="min-w-[700px]">
          <BaseForm
            name="Menu"
            labels="Accessible?"
            header="สิทธิ์การใช้งานระบบ"
            required
          >
            <Panel
              text="รายละเอียดสัญญาหลักประกันทางธุรกิจ"
              bgColor="#009640"
              focusColor="#fff"
              onCheckChange={handleCheckChange}
              content={
                <>
                  <Panel text="การจัดการผู้ใช้งาน" isChecked={true} />
                  <Panel text="การจัดการสิทธิ์" isChecked={true} />
                </>
              }
            />

            <Panel
              text="รายละเอียดสัญญาหลักประกันทางธุรกิจ"
              bgColor="#009640"
              focusColor="#fff"
              onCheckChange={handleCheckChange}
              content={
                <>
                  <Panel
                    text="ข้อมูลระบบ"
                    bgColor="#ECFEF9"
                    focusColor="#000"
                    content={
                      <>
                        <Panel text="วันหยุดประจำปี" isChecked={true} />
                        <Panel text="ข้อมูลเหตุบังคับหลักประกัน" isChecked={true} />
                        <Panel
                          text="ข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ"
                          isChecked={true}
                        />
                        <Panel text="ข้อมูลในใบเสร็จรับเงิน" isChecked={true} />
                        <Panel text="ข้อมูล ฝสข., สนจ., และ สาขา" isChecked={true} />
                      </>
                    }
                  />
                  <Panel
                    text="ข้อมูลที่อยู่"
                    bgColor="#ECFEF9"
                    focusColor="#000"
                    content={
                      <>
                        <Panel text="ตำบล/แขวง และรหัสไปรษณีย์" isChecked={true} />
                        <Panel text="อำเภอ/เขต" isChecked={true} />
                        <Panel text="จังหวัด" isChecked={true} />
                        <Panel text="ประเทศ" isChecked={true} />
                      </>
                    }
                  />
                </>
              }
            />
          </BaseForm>
        </div>
      </div>
    </div>
  );
};

export default RoleForm;
