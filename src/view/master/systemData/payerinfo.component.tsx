import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import DataTable from "../../../component/ui/datatable.component";
import InputText from "../../../component/ui/inputtext.component";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IPayerInfoMaster,
  IPayerInfoMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";

interface IFormData {
  address: string;
  juristicRegistrationNumber: string;
  name: string;
  phoneNumber: string;
  postalCode: string;
}

export const PayerInfoMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    juristicRegistrationNumber: "",
    phoneNumber: "",
    postalCode: "",
    name: "",
    address: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editTarget, setEditTarget] = useState<IPayerInfoMaster>({
    payerId: 0,
    address: "",
    juristicRegistrationNumber: "",
    name: "",
    phoneNumber: "",
    postalCode: "",
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [payerInfoMasterData, setPayerInfoMasterData] = useState<
    IPayerInfoMaster[]
  >([]);

  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    MasterService.getPayerInfoMaster()
      .then((res) => {
        setPayerInfoMasterData(res);
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const payload: IPayerInfoMasterPayload = {
      payerId: 0,
      address: "",
      name: "",
      isActive: false,
      juristicRegistrationNumber: "",
      phoneNumber: "",
      postalCode: "",
    };

    if (mode === "add") {
      payload.address = formData.address;
      payload.name = formData.name;
      payload.juristicRegistrationNumber = formData.juristicRegistrationNumber;
      payload.phoneNumber = formData.phoneNumber;
      payload.postalCode = formData.postalCode;

      MasterService.postPayerInfoMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
          alert("บันทึกข้อมูลสำเร็จ");
        })
        .catch(() => {
          alert("ผิดพลาด");
        })
        .finally(() => {});
    } else {
      payload.payerId = editTarget.payerId;
      payload.isActive = editTarget.isActive;
      payload.address = formData.address;
      payload.name = formData.name;
      payload.juristicRegistrationNumber = formData.juristicRegistrationNumber;
      payload.phoneNumber = formData.phoneNumber;
      payload.postalCode = formData.postalCode;

      MasterService.putPayerInfoMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
        })
        .catch(() => {})
        .finally(() => {});
    }
  };

  const handleDelete = (id: any) => {
    MasterService.deletePayerInfoMasterById(id)
      .then(() => {})
      .catch(() => {})
      .finally(() => {});
  };

  return (
    <>
      <div className=" lg:flex-row gap-4 mx-[35px] ">
        <BaseForm label="ข้อมูลในใบเสร็จรับเงิน">
          <div className="w-full"></div>
        </BaseForm>
      </div>


      <PopupDialog
        header="เพิ่มข้อมูลข้อมูลในใบเสร็จรับเงิน"
        ref={popupRef}
        onClose={() => {}}
      >
        <div className="w-[761px]">
          <div className="flex flex-wrap gap-4 mx-8">
            <div className="w-full">
              <BaseForm label="เลขการจดทะเบียนนิติบุคคล">
                <InputText
                  placeholder="เลขการจดทะเบียนนิติบุคคล"
                  value={formData.juristicRegistrationNumber}
                  maxLength={11}
                  onChange={(val: string) => {
                    handleChange("juristicRegistrationNumber", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ชื่อ">
                <InputText
                  placeholder="ชื่อ"
                  value={formData.name}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("name", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="ที่อยู่">
                <InputText
                  placeholder="ที่อยู่"
                  value={formData.address}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("address", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="เลขโทรศัพท์">
                <InputText
                  placeholder="เลขโทรศัพท์"
                  value={formData.phoneNumber}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("phoneNumber", val);
                  }}
                />
              </BaseForm>
            </div>

            <div className="w-full">
              <BaseForm label="รหัสไปรษณีย์">
                <InputText
                  placeholder="รหัสไปรษณีย์"
                  value={formData.postalCode}
                  maxLength={50}
                  onChange={(val: string) => {
                    handleChange("postalCode", val);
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
                  handleChange("juristicRegistrationNumber", "");
                  handleChange("address", "");
                  handleChange("name", "");
                  handleChange("phoneNumber", "");
                  handleChange("postalCode", "");
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] w-[100px] text-[16px]"
                onClick={() => {
                  handleSave();
                }}
              />
            </div>
          </div>
        </div>
      </PopupDialog>

      <DataTable<IPayerInfoMaster>
        header="รายการใบเสร็จรับเงิน"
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
        editFunction={(data: IPayerInfoMaster, index) => {
          setMode("edit");
          setEditTarget(data);
          setFormData({
            juristicRegistrationNumber: data.juristicRegistrationNumber,
            name: data.name,
            address: data.address,
            phoneNumber: data.phoneNumber,
            postalCode: data.postalCode,
          });
          popupRef.current?.openPopup();
        }}
        deleteMode="function"
        deleteFunction={(data: IPayerInfoMasterPayload, index) => {
          handleDelete(data.payerId);
        }}
        data={payerInfoMasterData}
        columns={[
          {
            header: "เลขการจดทะเบียนนิติบุคคล",
            key: "juristicRegistrationNumber",
            class: "whitespace-nowrap",
          },
          {
            header: "ชื่อ",
            key: "name",
            class: "whitespace-nowrap",
          },
          {
            header: "สร้างโดย",
            key: "createByName",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่สร้าง",
            key: "createDate",
            class: "whitespace-nowrap",
            type: "datetime",
          },
          {
            header: "แก้ไขโดย",
            key: "updateByName",
            class: "whitespace-nowrap",
          },
          {
            header: "วันที่แก้ไข",
            key: "updateDate",
            class: "whitespace-nowrap",
            type: "datetime",
          },
        ]}
      />
    </>
  );
};
