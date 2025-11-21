import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import { Button } from "../../../component/ui/button.component";
import DataTable from "../../../component/ui/datatable.component";
import DatePickerComponent from "../../../component/ui/datepicker.component";
import InputText from "../../../component/ui/inputtext.component";
import Layout from "../../../component/ui/layout.component";
import LoadingPopup from "../../../component/ui/loading.component";
import Panel from "../../../component/ui/panel.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";

const ReferenceData: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const popupRefUser = useRef<IPopupRef>(null);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 0);
  }, []);
  return (
    <div>
      <LoadingPopup open={loading} />
      <Layout header="การจัดการ Master Data | ข้อมูลที่อยู่">
        {!loading && (
          <>
            <div className="space-y-8">
              <Panel header="ประเภทเอกสารสิทธิที่ดิน">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทเอกสารสิทธิที่ดิน">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทเอกสารสิทธิที่ดิน"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทเอกสารสิทธิที่ดิน"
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

                      <BaseForm label="ประเภทเอกสารสิทธิที่ดิน">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทเอกสารสิทธิที่ดิน"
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
                  header="รายการประเภทเอกสารสิทธิที่ดิน"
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
                      header: "ประเภทเอกสารสิทธิที่ดิน",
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

              <Panel header="ประเภทเอกสารสิทธิเรียกร้อง">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทเอกสารสิทธิเรียกร้อง">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทเอกสารสิทธิเรียกร้อง"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทเอกสารสิทธิเรียกร้อง"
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

                      <BaseForm label="ประเภทเอกสารสิทธิเรียกร้อง">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทเอกสารสิทธิเรียกร้อง"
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
                  header="รายการประเภทเอกสารสิทธิเรียกร้อง"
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
                      header: "ประเภทเอกสารสิทธิเรียกร้อง",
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

              <Panel header="ประเภทเอกสารสิทธิการเช่า">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทเอกสารสิทธิการเช่า">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ประเภทเอกสารสิทธิการเช่า"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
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

                      <BaseForm label="ประเภทเอกสารสิทธิการเช่า">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทเอกสารสิทธิการเช่า"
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
                  header="รายการประเภทเอกสารสิทธิการเช่า"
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
                      header: "ประเภทเอกสารสิทธิการเช่า",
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

              <Panel header="ประเภทเอกสารอ้างอิงเรือ">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทเอกสารอ้างอิงเรือ">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทเอกสารอ้างอิงเรือ"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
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

                      <BaseForm label="ประเภทเอกสารอ้างอิงเรือ">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทเอกสารอ้างอิงเรือ"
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
                  header="รายการประเภทเอกสารอ้างอิงเรือ"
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
                      header: "ประเภทเอกสารอ้างอิงเรือ",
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

              <Panel header="ประเภทเอกสารอ้างอิงรถ">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทเอกสารอ้างอิงรถ">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทเอกสารอ้างอิงรถ"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทเอกสารอ้างอิงรถ"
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

                      <BaseForm label="ประเภทเอกสารอ้างอิงรถ">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทเอกสารอ้างอิงรถ"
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
                  header="รายการประเภทเอกสารอ้างอิงรถ"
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
                      header: "ประเภทเอกสารอ้างอิงรถ",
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

              <Panel header="ประเภทเอกสารอ้างอิงเครื่องบิน">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทเอกสารอ้างอิงเครื่องบิน">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทเอกสารอ้างอิงเครื่องบิน"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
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

                      <BaseForm label="ประเภทเอกสารอ้างอิงเครื่องบิน">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทเอกสารอ้างอิงเครื่องบิน"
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
                  header="รายการประเภทเอกสารอ้างอิงเครื่องบิน"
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
                      header: "ประเภทเอกสารอ้างอิงเครื่องบิน",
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

              <Panel header="ประเภทเอกสารอ้างอิงอสังหาริมทรัพย์">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทเอกสารอ้างอิงอสังหาริมทรัพย์">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทเอกสารอ้างอิงอสังหาริมทรัพย์"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทเอกสารอ้างอิงอสังหาริมทรัพย์"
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

                      <BaseForm label="ประเภทเอกสารอ้างอิงอสังหาริมทรัพย์">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทเอกสารอ้างอิงอสังหาริมทรัพย์"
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
                  header="รายการประเภทเอกสารอ้างอิงอสังหาริมทรัพย์"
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
                      header: "ประเภทเอกสารอ้างอิงอสังหาริมทรัพย์",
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

              <Panel header="ประเภทเอกสารอ้างอิงเครื่องจักร">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ประเภทเอกสารอ้างอิงเครื่องจักร">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ระบุประเภทเอกสารอ้างอิงเครื่องจักร"
                        value={""}
                        maxLength={11}
                        onChange={(val: string) => {}}
                      />
                    </div>
                  </BaseForm>

                  <BaseForm>
                    <div className="w-[120px] h-[40px]">
                      <Button text="ค้นหา" />
                    </div>
                  </BaseForm>
                </div>

                <PopupDialog
                  header="เพิ่มข้อมูลประเภทเอกสารอ้างอิงเครื่องจักร"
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

                      <BaseForm label="ประเภทเอกสารอ้างอิงเครื่องจักร">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุประเภทเอกสารอ้างอิงเครื่องจักร"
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
                  header="รายการประเภทเอกสารอ้างอิงเครื่องจักร"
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
                      header: "ประเภทเอกสารอ้างอิงเครื่องจักร",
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
            </div>
          </>
        )}
      </Layout>
    </div>
  );
};

export default ReferenceData;
