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
import InputText from "../../../component/ui/inputtext.component";

import MasterService from "../../../service/master.service";
import {
  IHolidayData,
  IHolidayDataPayload,
} from "../../../model/master/masterdata.model";

interface IFormData {
  holidayName: string;
  holidayDate: string;
}
const ManageDataMaster = () => {
  const [loading, setLoading] = useState(true);
  const popupRefUser = useRef<IPopupRef>(null);

  const [searchHolidayDate, setSearchHolidayDate] = useState("");
  const [holidayData, setHolidayData] = useState<IHolidayData[]>([]);
  const [formData, setFormData] = useState<IFormData>({
    holidayName: "",
    holidayDate: "",
  });

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    MasterService.getHolidayData()
      .then((res) => {
        console.log("res: ", res);
        setHolidayData(res);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {});
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 0);
  }, []);

  const handleSaveHoliday = () => {
    const { holidayName, holidayDate } = formData;
    if (!holidayName || !holidayDate) {
      alert("กรุณากรอกชื่อวันหยุดประจำปี");
      return;
    }

    const payload: IHolidayDataPayload = {
      holidayName,
      holidayDate,
      holidayId: 0,
      isActive: true,
    };
    console.log(
      "holidayDate:",
      formData.holidayDate,
      "type:",
      typeof formData.holidayDate
    );

    console.log("payload: ", payload);

    MasterService.postHolidayData(payload)
      .then((res) => {
        alert("บันทึกข้อมูลเรียบร้อย");
        popupRefUser.current?.closePopup();
        handleChange("holidayName", "");
        handleChange("holidayDate", null);
      })
      .catch((err) => {
        console.error(err);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      });
  };

  const handleEditHoliday = (row: IHolidayData) => {
    const payload: IHolidayDataPayload = {
      holidayName: row.holidayName,
      holidayDate: row.holidayDate,
      holidayId: row.holidayId,
      isActive: row.isActive,
    };

    console.log("payload: ", payload);
    MasterService.putHolidayById(payload)
      .then((res) => {
        setFormData({
          ...formData,
          holidayName: res.holidayName,
          holidayDate: res.holidayDate, // string ISO
        });
        popupRefUser.current?.openPopup();
      })
      .catch((err) => alert(`Warning: ${err}`))

      .finally(() => {});
  };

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
                      <DatePickerComponent
                        placeholder="เลือกวันที่"
                        value={searchHolidayDate}
                        onChange={(date) => {
                          setSearchHolidayDate(date.toISOString());
                        }}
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
                  header="เพิ่มวันหยุดประจำปี"
                  ref={popupRefUser}
                  onClose={() => {
                    handleChange("holidayName", "");
                    handleChange("holidayDate", null);
                  }}
                >
                  <div className="w-[761px]">
                    <div className="flex gap-4 mx-8">
                      <BaseForm label="วันหยุด">
                        <div className="w-[266px]">
                          <DatePickerComponent
                            placeholder="เลือกวันที่"
                            value={formData.holidayDate}
                            onChange={(date) => {
                              setFormData({
                                ...formData,
                                holidayDate: date.toISOString(),
                              });
                            }}
                          />
                        </div>
                      </BaseForm>

                      <BaseForm label="ชื่อวันหยุดประจำปี">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุชื่อวันหยุดประจำปี"
                            value={formData.holidayName}
                            maxLength={50}
                            onChange={(e) => handleChange("holidayName", e)}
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
                            handleChange("holidayName", "");
                            handleChange("holidayDate", null);
                          }}
                        />
                        <Button text="บันทึก" onClick={handleSaveHoliday} />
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
                  editFunction={handleEditHoliday}
                  deleteMode="function"
                  deleteFunction={() => {}}
                  data={holidayData}
                  columns={[
                    {
                      header: "วันที่",
                      key: "holidayDate",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "ชื่อวันหยุดประจำปี",
                      key: "holidayName",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "สร้างโดย",
                      key: "createBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่สร้าง",
                      key: "createDate",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "แก้ไขโดย",
                      key: "updateBy",
                      class: "whitespace-nowrap",
                    },
                    {
                      header: "วันที่แก้ไข",
                      key: "updateDate",
                      class: "whitespace-nowrap",
                    },
                  ]}
                />
              </Panel>

              <Panel header="ข้อมูลเหตุบังคับคดี">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ชื่อเหตุบังคับคดี">
                    <div className="w-[352px]">
                      <InputText
                        placeholder="ชื่อเหตุบังคับคดี"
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

                      <BaseForm label="ชื่อเหตุบังคับคดี">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ชื่อเหตุบังคับคดี"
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
                  header="รายการข้อมูลเหตุบังคับคดี"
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
                      header: "ชื่อเหตุบังคับคดี",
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

              <Panel header="ข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ชื่อข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ชื่อข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ"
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

                      <BaseForm label="ชื่อข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ชื่อข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ"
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
                  header="รายการข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ"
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
                      header: "ชื่อข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ",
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

              <Panel header="ข้อมูลในใบเสร็จรับเงิน">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ชื่อข้อมูลในใบเสร็จรับเงิน">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ชื่อข้อมูลในใบเสร็จรับเงิน"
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

                      <BaseForm label="ชื่อข้อมูลในใบเสร็จรับเงิน">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ชื่อข้อมูลในใบเสร็จรับเงิน"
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
                  header="รายการข้อมูลในใบเสร็จรับเงิน"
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
                      header: "ชื่อข้อมูลในใบเสร็จรับเงิน",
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

              <Panel header="ข้อมูล ฝสข., สนจ., และ สาขา">
                <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
                  <BaseForm label="ชื่อข้อมูล ฝสข., สนจ., และ สาขา">
                    <div className="w-[305px]">
                      <InputText
                        placeholder="ชื่อข้อมูล ฝสข., สนจ., และ สาขา"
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

                      <BaseForm label="ชื่อข้อมูล ฝสข., สนจ., และ สาขา">
                        <div className="w-[429px]">
                          <InputText
                            placeholder="ระบุชื่อข้อมูล ฝสข., สนจ., และ สาขา"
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
                  header="รายการข้อมูล ฝสข., สนจ., และ สาขา"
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
                      header: "ชื่อข้อมูล ฝสข., สนจ., และ สาขา",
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

export default ManageDataMaster;
