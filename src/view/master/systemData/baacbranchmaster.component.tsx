import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IBaacBranchMaster,
  IBaacBranchMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  baacProvinceOfficeId: number;
  branchCode: string;
  branchName: string;
  orgBranchCode: string;
}

export const BaacBranchMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    baacProvinceOfficeId: 0,
    branchCode: "",
    branchName: "",
    orgBranchCode: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IBaacBranchMaster>({
    baacBranchId: 0,
    baacProvinceOfficeId: 0,
    baacProvinceOfficeMaster: {},
    branchCode: "",
    branchName: "",
    orgBranchCode: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [beastOfBurdenTypeMasterData, setBeastOfBurdenTypeMasterData] =
    useState<IBaacBranchMaster[]>([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getBaacBranchMaster()
      .then((res) => {
        console.log(res);
        setBeastOfBurdenTypeMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IBaacBranchMasterPayload = {
      baacBranchId: 0,
      baacProvinceOfficeId: 0,
      branchCode: "",
      branchName: "",
      orgBranchCode: "",
      isActive: false,
    };

    if (mode === "add") {
      payload.baacProvinceOfficeId = formData.baacProvinceOfficeId;
      payload.branchCode = formData.branchCode;
      payload.branchName = formData.branchName;
      payload.orgBranchCode = formData.orgBranchCode;

      MasterService.postBaacBranchMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {
          //alert
        })
        .finally(() => {});
    } else {
      payload.baacBranchId = editTarget.baacBranchId;
      payload.baacProvinceOfficeId = editTarget.baacProvinceOfficeId;
      payload.isActive = editTarget.isActive;
      payload.branchCode = formData.branchCode;
      payload.branchName = formData.branchName;
      payload.orgBranchCode = formData.orgBranchCode;

      MasterService.putBaacBranchMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deleteBeastOfBurdenTypeMasterById(id)
      .then(() => {
        handleGetData();
      })
      .catch(() => {})
      .finally(() => {});
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 ml-[35px] ">
        <BaseForm label="ประเภทสัตว์พาหนะ">
          <div className="w-[305px]">
            <InputText
              placeholder="ระบุชื่อประเภทสัตว์พาหนะ"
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
        header="เพิ่มข้อมูลประเภทสัตว์พาหนะ"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-[761px]">
          <div className="flex gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="รหัสประเภทสัตว์พาหนะ">
                <InputText
                  placeholder="ระบุรหัสประเภทสัตว์พาหนะ"
                  value={formData.dbdBeastOfBurdenTypeCode}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdBeastOfBurdenTypeCode", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อสัตว์พาหนะ">
                <InputText
                  placeholder="ระบุชื่อสัตว์พาหนะ"
                  value={formData.dbdBeastOfBurdenTypeName}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("dbdBeastOfBurdenTypeName", val);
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
                  handleChange("dbdBeastOfBurdenTypeCode", "");
                  handleChange("dbdBeastOfBurdenTypeName", "");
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
        header="รายการประเภทสัตว์พาหนะ"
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
        editFunction={(data: IBeastOfBurdenTypeMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            dbdBeastOfBurdenTypeCode: data.dbdBeastOfBurdenTypeCode,
            dbdBeastOfBurdenTypeName: data.dbdBeastOfBurdenTypeName,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IBeastOfBurdenTypeMaster, index) => {
          handleDelete(data.beastOfBurdenTypeId);
        }}
        data={beastOfBurdenTypeMasterData}
        columns={[
          {
            header: "รหัสประเภทสัตว์พาหนะ",
            key: "dbdBeastOfBurdenTypeCode",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อสัตว์พาหนะ",
            key: "dbdBeastOfBurdenTypeName",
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
