import { BaseForm, Panel } from "../../../component/ui";

const RoleForm: React.FC = () => {
  return (
    <div className="px-2">
      <h2 className="text-left">เพิ่มบทบาท</h2>

      {/* wrapper สำหรับ scroll horizontal */}
      <div className="overflow-x-auto">
        <div className="min-w-[700px]">
          <BaseForm name="Menu" labels="Accessible?" header="สิทธิ์การใช้งานระบบ" required>
            <Panel
              text="รายละเอียดสัญญาหลักประกันทางธุรกิจ"
              bgColor="#009640"
              focusColor="#fff"
              borderColor="black.200"
              defaultOpen={true}
              content={
                <>
                  <Panel text="การจัดการผู้ใช้งาน" level={3} />
                  <Panel text="การจัดการสิทธิ์" level={3} />
                </>
              }
            />
            <Panel
              text="รายละเอียดสัญญาหลักประกันทางธุรกิจ"
              bgColor="#009640"
              focusColor="#fff"
              borderColor="black.200"
              defaultOpen={true}
              content={
                <>
                  <Panel
                    text="ข้อมูลระบบ"
                    bgColor="#ECFEF9"
                    borderColor="#DEE2E6"
                    focusColor="#000"
                    defaultOpen={false}
                    content={
                      <>
                        <Panel text="วันหยุดประจำปี" level={3} />
                        <Panel text="ข้อมูลเหตุบังคับหลักประกัน" level={3} />
                        <Panel
                          text="ข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ"
                          level={3}
                        />
                        <Panel text="ข้อมูลในใบเสร็จรับเงิน" level={3} />
                        <Panel text="ข้อมูล ฝสข., สนจ., และ สาขา " level={3} />
                      </>
                    }
                  />
                  <Panel
                    text="ข้อมูลที่อยู่"
                    bgColor="#ECFEF9"
                    borderColor="#DEE2E6"
                    focusColor="#000"
                    defaultOpen={false}
                    content={
                      <>
                        <Panel text="ตำบล/แขวง และรหัสไปรษณีย์" level={3} />
                        <Panel text="อำเภอ/เขต" level={3} />
                        <Panel text="จัดหวัด" level={3} />
                        <Panel text="ประเทศ" level={3} />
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
