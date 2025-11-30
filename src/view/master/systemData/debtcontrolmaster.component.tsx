import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import { IPopupRef } from "../../../component/ui/popupdialog.component";
import { Button } from "../../../component/ui/button.component";
import {
  IDebtControlMaster,
  IDebtControlMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import TextArea from "antd/es/input/TextArea";
import { useLoading } from "../../../component/ui/loading.component";

interface IFormData {
  controlDescription: string;
}

export const DebtControlMaster: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);
  const [formData, setFormData] = useState<IFormData>({
    controlDescription: "",
  });

  const [mode] = useState<"add" | "edit">("add");
  const [editTarget] = useState<IDebtControlMaster>({
    debtControlId: 0,
    controlDescription: "",
    debtDescription: "",
    financialInstituteId: 0,
    isActive: false,
    isDelete: false,
    createBy: 0,
    createDate: "",
    updateBy: 0,
    updateDate: "",
  });

  const [_, setDebtControlMasterData] = useState<IDebtControlMaster[]>([]);
  const { showLoading, hideLoading } = useLoading();
  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {
    showLoading();
    MasterService.getDebtControlMaster()
      .then((res) => {
        console.log(res);
        setDebtControlMasterData(res);

        const latest = res[res.length - 1];

        // ถ้ามีข้อมูล ให้ใช้ debtDescription ของตัวล่าสุด
        setFormData({
          controlDescription: latest ? latest.controlDescription : "",
        });

        hideLoading();
      })
      .catch((err) => {hideLoading();})
      .finally(() => {});
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    showLoading();
    const payload: IDebtControlMasterPayload = {
      controlDescription: "",
      debtControlId: 0,
      debtDescription: "",
      financialInstituteId: 0,
      isActive: false,
    };

    if (mode === "add") {
      payload.controlDescription = formData.controlDescription;

      MasterService.postDebtControlMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
          hideLoading();
        })
        .catch(() => {hideLoading();})
        .finally(() => {});
    } else {
      payload.debtControlId = editTarget.debtControlId;
      payload.isActive = editTarget.isActive;
      payload.controlDescription = formData.controlDescription;

      MasterService.putDebtControlMaster(payload)
        .then(() => {
          popupRef.current?.closePopup();
          handleGetData();
          hideLoading();
        })
        .catch(() => {hideLoading();})
        .finally(() => {});
    }
  };

  return (
    <>
      <div className=" lg:flex-row gap-4 mx-[35px] ">
        <BaseForm label="ข้อมูลเหตุบังคับหลักประกัน">
          <div className="w-full">
            <TextArea
              value={formData.controlDescription}
              onChange={(e) =>
                handleChange("controlDescription", e.target.value)
              }
              placeholder="กรอกข้อมูลเหตุบังคับหลักประกัน"
              autoSize={{ minRows: 18, maxRows: 18 }}
            />

            <div className="ml-auto flex space-x-4 w-[200px] h-[40px] mt-5 mb-5">
              <Button
                text="ยกเลิก"
                bgColor="black"
                textColor="white"
                onClick={() => {
                  handleChange("controlDescription", "");
                }}
              />
              <Button
                text="บันทึก"
                onClick={() => {
                  handleSave();
                  handleChange("controlDescription", "");
                }}
              />
            </div>
          </div>
        </BaseForm>
      </div>
    </>
  );
};
