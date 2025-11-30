import { useEffect, useRef, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import { Button } from "../../../component/ui/button.component";
import {
  IDebtControlMaster,
  IDebtControlMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import TextArea from "antd/es/input/TextArea";

import { useToast } from "../../../component/ui/toastnotify.component";

import { useLoading } from "../../../component/ui/loading.component";

interface IFormData {
  controlDescription: string;
  oldControlDescription: string;
}

export const DebtControlMaster: React.FC = () => {
  const [formData, setFormData] = useState<IFormData>({
    controlDescription: "",
    oldControlDescription: "",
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


  const { success, error } = useToast();


  useEffect(() => {
    handleGetData();
  }, []);

  const handleGetData = () => {

    showLoading();

    MasterService.getDebtControlMaster()
      .then((res) => {
        const latest = res[0];
        setFormData({
          controlDescription: latest ? latest.controlDescription : "",
          oldControlDescription: latest ? latest.controlDescription : "",
        });


        hideLoading();
      })
      .catch((err) => {hideLoading();{ title: err.error }})
      .finally(() => {});

  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    showLoading();

    if(formData.controlDescription === null || formData.controlDescription ===""){
      error({title: "กรุณากรอกข้อมูลเหตุบังคับหลักประกัน"})
      return;
    }

    const payload: IDebtControlMasterPayload = {
      controlDescription: "",
      debtControlId: 0,
      debtDescription: "",
      financialInstituteId: 0,
      isActive: false,
    };
    showLoading()
    if (mode === "add") {
      payload.controlDescription = formData.controlDescription;

      MasterService.postDebtControlMaster(payload)
        .then(() => {
          hideLoading()
          success({title: "บันทึกข้อมูลสำเร็จ"})
          handleGetData();

          hideLoading();
        })
        .catch((err) => {hideLoading();{ title: err.error }})
        .finally(() => {});

    } else {
      payload.debtControlId = editTarget.debtControlId;
      payload.isActive = editTarget.isActive;
      payload.controlDescription = formData.controlDescription;

      MasterService.putDebtControlMaster(payload)
        .then(() => {
          hideLoading()
          success({title: "บันทึกข้อมูลสำเร็จ"})
          handleGetData();
          hideLoading();
        })

        .catch((err) => {hideLoading();{ title: err.error }})
        .finally(() => {});

    }
  };

  return (
    <>
      <div className=" lg:flex-row gap-4 mx-[35px] ">
        <BaseForm label="ข้อมูลเหตุบังคับหลักประกัน" required>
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
                  handleChange("controlDescription", formData.oldControlDescription);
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
        </BaseForm>
      </div>
    </>
  );
};
