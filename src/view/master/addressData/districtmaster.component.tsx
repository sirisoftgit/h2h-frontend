import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IDistrictMaster,
  IDistrictMasterPayload,
  IProvinceMaster,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  dbaDistrictCode: string;
  dbaDistrictName: string;
  provinceMaster: IProvinceMaster
}

export const DistrictMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    dbaDistrictCode: "",
    dbaDistrictName: "",
    provinceMaster: {
      provinceId: 0,
      dbdProvinceCode: "",
      dbdProvinceName: "",
      districtMaster: [],
      isActive: false,
      isDelete: false,
      createBy: 0,
      createDate: "",
      updateBy: 0,
      updateDate: "",
    },
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IDistrictMaster>({
    districtId: 0,
    provinceId: 0,
    dbaDistrictCode: "",
    dbaDistrictName: "",
    provinceMaster: {
      provinceId: 0,
      dbdProvinceCode: "",
      dbdProvinceName: "",
      districtMaster: [],
      isActive: false,
      isDelete: false,
      createBy: 0,
      createDate: "",
      updateBy: 0,
      updateDate: "",
    },
    subDistrictMaster: [],
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [districtMasterData, setDistrictMasterData] = useState<
    IDistrictMaster[]
  >([]);

  const [provinceList, setProvinceList] = useState<IProvinceMaster[]>([]);
  useEffect(() => {
    handleGetData();
    handleGetProvince();
  }, []);

  const handleGetData = () => {
    MasterService.getDistrictMaster()
      .then((res) => {
        console.log(res);
        setDistrictMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };
  const handleGetProvince = () => {
    MasterService.getProvinceMaster()
      .then((res) => {
        setProvinceList(res);
      })
      .catch(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IDistrictMasterPayload = {
      dbaDistrictCode: "",
      dbaDistrictName: "",
      districtId: 0,
      provinceId: 0,
      provinceMaster: {
        provinceId: 0,
        dbdProvinceCode: "",
        dbdProvinceName: "",
        districtMaster: [],
        isActive: false,
        isDelete: false,
        createBy: 0,
        createDate: "",
        updateBy: 0,
        updateDate: "",
      },
      subDistrictMaster: [],
      isActive: false,
    };

    if (mode === "add") {
      payload.dbaDistrictCode = formData.dbaDistrictCode;
      payload.dbaDistrictName = formData.dbaDistrictName;
      payload.provinceId = formData.provinceMaster.provinceId;

      MasterService.postDistrictMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.districtId = editTarget.districtId;
      payload.provinceId = editTarget.provinceId;
      payload.isActive = editTarget.isActive;
      payload.dbaDistrictCode = formData.dbaDistrictCode;
      payload.dbaDistrictName = formData.dbaDistrictName;
      payload.provinceId = formData.provinceMaster.provinceId;

      MasterService.putDistrictMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteDistrictMasterrById(id)
      .then(() => {handleGetData();})
      .catch(() => {})
      .finally(() => {});
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
        <BaseForm label="อำเภอ/เขต">
          <div className="w-[305px]">
            <InputText
              placeholder="ระบุชื่ออำเภอ/เขต"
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
        header="เพิ่มข้อมูลอำเภอ/เขต"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-[761px]">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="จังหวัด">
                <select
                  className="border rounded px-3 py-2 w-full"
                  value={formData.provinceMaster.provinceId}
                  onChange={(e) => {
                    const selected = provinceList.find(
                      (item) => item.provinceId === Number(e.target.value)
                    );

                    if (selected) {
                      handleChange("provinceMaster", selected);
                    }
                  }}
                >
                  <option value={0}>เลือกจังหวัด</option>

                  {provinceList.map((item) => (
                    <option key={item.provinceId} value={item.provinceId}>
                      {item.dbdProvinceName}
                    </option>
                  ))}
                </select>
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="รหัสอำเภอ/เขต">
                <InputText
                  placeholder="ระบุรหัสอำเภอ/เขต"
                  value={formData.dbaDistrictCode}
                  maxLength={2}
                  onChange={(val: string) => {
                    handleChange("dbaDistrictCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่ออำเภอ/เขต">
                <InputText
                  placeholder="ระบุชื่ออำเภอ/เขต"
                  value={formData.dbaDistrictName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbaDistrictName", val);
                  }}
                />
              </BaseForm>
            </div>
          </div>
          <div className="flex mt-6 space-x-4 mx-8 mb-4">
            <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
              <Button
                text="ยกเลิก"
                outline={true}
                bgColor="black"
                textColor="gray"
                onClick={() => {
                  popupRef.current?.closePopup();
                  handleChange("dbaDistrictCode", "");
                  handleChange("dbaDistrictName", "");
                }}
              />
              <Button
                text="บันทึก"
                onClick={() => {
                  handleSave();
                }}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable
        header="รายการอำเภอ/เขต"
        addButtonText="เพิ่ม"
        showAdd
        showAction
        showEdit
        showDelete
        addMode="function"
        addFunction={() => {
          setMode("add");
          popupRef.current?.openPopup();
        }}
        editMode="function"
        editFunction={(data: IDistrictMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbaDistrictCode: data.dbaDistrictCode,
            dbaDistrictName: data.dbaDistrictName,
            provinceMaster: data.provinceMaster,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IDistrictMaster, index) => {
          handleDelete(data.districtId);
        }}
        data={districtMasterData}
        columns={[
          {
            header: "รหัสอำเภอ/เขต",
            key: "dbaDistrictCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่ออำเภอ/เขต",
            key: "dbaDistrictName",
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
    </>
  );
};
