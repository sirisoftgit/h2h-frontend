import { useEffect, useRef, useState } from "react";
import LoadingPopup from "../../../component/ui/loading.component";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import BaseForm from "../../../component/ui/baseform.component";
import DatePickerComponent from "../../../component/ui/datepicker.component";
import { Button } from "../../../component/ui/button.component";
import DataTable from "../../../component/ui/datatable.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import Dropdown from "../../../component/ui/dropdown.component";
import InputText from "../../../component/ui/inputtext.component";
const ManageDataMaster = () => {
  const [loading, setLoading] = useState(true);
  const popupRefUser = useRef<IPopupRef>(null);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);
  return (
    <div>
      <LoadingPopup open={loading} />
      <Layout header="การจัดการ Master Data | ข้อมูลระบบ">
        {!loading && (
          <>
            <div className="space-y-8">
              <Panel header="ข้อมูลวันหยุดประจำปี">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="วันที่">
                    <div className="w-[305px]">
                      <DatePickerComponent />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลผู้ใช้งาน"
                  ref={popupRefUser}
                  onClose={() => {}}
                >
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="วันหยุด">
                        <div className="w-[266px]">
                          <DatePickerComponent />
                        </div>
                      </BaseForm>

                      <BaseForm label="ชื่อวันหยุดประจำปี">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุชื่อวันหยุดประจำปี"
                            value={""}
                            maxLength={11}
                            onChange={(val: string) => {}}
                          />
                        </div>
                      </BaseForm>
                    </div>
                    <div className="flex mt-6 space-x-4 mx-8 mb-4">
                      <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                        <Button
                          text="ยกเลิก"
                          outline={true}
                          bgColor="black"
                          textColor="gray"
                          onClick={() => {
                            popupRefUser.current?.closePopup();
                          }}
                        />
                        <Button text="บันทึก" onClick={() => {}} />
                      </div>
                    </div>
                  </div>
                </PopupDialog>

                <DataTable
                  header="รายการวันหยุดประจำปี"
                  addButtonText="เพิ่ม"
                  showAdd
                  showAction
                  showEdit
                  showDelete
                  addMode="function"
                  addFunction={() => popupRefUser.current?.openPopup()}
                  editMode="function"
                  editFunction={() => {}}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={[]}
                  columns={[
                    {
                      header: "วันที่",
                      key: "employeeAccountCode",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ชื่อวันหยุดประจำปี",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "roleName",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="ข้อมูลเหตุบังคับคดี">
                <div>กำลังพัฒนา...</div>
              </Panel>

              <Panel header="ข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ">
                <div>กำลังพัฒนา...</div>
              </Panel>

              <Panel header="ข้อมูลในใบเสร็จรับเงิน">
                <div>กำลังพัฒนา...</div>
              </Panel>

              <Panel header="ข้อมูล ฝสข., สนจ., และ สาขา">
                <div>กำลังพัฒนา...</div>
              </Panel>
            </div>
          </>
        )}
      </Layout>
    </div>
  );
};

export default ManageDataMaster;
