import { useEffect, useState } from "react";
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
import InputTextArea from "../../../component/ui/inputtextarea.component";

interface IFormData {
  debtControlId: number;
  controlDescription: string;
  oldControlDescription: string;
}



export const DebtControlMaster: React.FC = () => {
  const [formData, setFormData] = useState<IFormData>({
    debtControlId: 0,
    controlDescription: "",
    oldControlDescription: "",
  });

  const [mode, setMode] = useState<"add" | "edit">("edit");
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
  const { showLoading, hideLoading } = useLoading();



  const { success, error } = useToast();

  const [submited, setSubmited] = useState<boolean>(false);


  useEffect(() => {
    handleGetData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = () => {
    showLoading();

    MasterService.getDebtControlMaster()
      .then((res) => {
        const latest = res[0];
        if (latest) {
          setMode("edit");
        }
        else {
          setMode("add");
        }
        setFormData({
          debtControlId: latest ? latest.debtControlId : 0,
          controlDescription: latest ? latest.controlDescription : "",
          oldControlDescription: latest ? latest.controlDescription : "",
        });
        hideLoading();
      })
      .catch((err) => {
        hideLoading();
        error({ title: err.error })
      })
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setSubmited(true)

    if(!formData.controlDescription) {
      return
    }

    // if (!formData.controlDescription === null || formData.controlDescription === "") {
    //   error({ title: "กรุณากรอกข้อมูลเหตุบังคับหลักประกัน" })
    //   return;
    // }

    const payload: IDebtControlMasterPayload = {
      controlDescription: "",
      debtControlId: 0,
      financialInstituteId: 0,
      isActive: false,
    };

    showLoading()
    if (mode === "add") {
      payload.controlDescription = formData.controlDescription;

      MasterService.postDebtControlMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          handleGetData();

          hideLoading();
        })
        .catch((err) => {
          hideLoading();
          error({ title: err.error })
        })
    } else {
      payload.debtControlId = formData.debtControlId;
      payload.isActive = editTarget.isActive;
      payload.controlDescription = formData.controlDescription;

      MasterService.putDebtControlMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          handleGetData();
          hideLoading();
        })
        .catch((err) => {
          hideLoading();
          error({ title: err.error })
        })
    }
  };

  return (
    <>
      <div className=" lg:flex-row gap-4 mx-[35px] ">
        <BaseForm label="ข้อมูลเหตุบังคับหลักประกัน" required={true}>
          <div className="w-full">
            <InputTextArea
              value={formData.controlDescription}
              onChange={(e) =>
                handleChange("controlDescription", e)
              }
              placeholder="กรอกข้อมูลเหตุบังคับหลักประกัน"
              autoSize={{ minRows: 18, maxRows: 18 }}
              // style={{ fontFamily: "IBM Plex Sans Thai" }}
              required
              submited={submited}
            />

            <div className="ml-auto flex space-x-4 w-[200px] h-[40px] mt-5 mb-5">
              <Button
                text="ยกเลิก"
                bgColor="#6C757E"
                textColor="white"
                className="p-[12px] w-[70px] text-[16px]"
                onClick={() => {
                  handleChange("controlDescription", formData.oldControlDescription);
                }}
              />
              <Button
                text="บันทึก"
                className="p-[12px] min-w-[100px] text-[16px]"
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
