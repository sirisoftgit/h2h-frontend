import { useEffect, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import { Button } from "../../../component/ui/button.component";
import {
  IDebtControlMaster,
  IDebtDescriptionMasterPayload,
} from "../../../model/master/masterdata.model";
import MasterService from "../../../service/master.service";
import TextArea from "antd/es/input/TextArea";
import { useLoading } from "../../../component/ui/loading.component";
import { useToast } from "../../../component/ui/toastnotify.component";
import InputTextArea from "../../../component/ui/inputtextarea.component";

interface IFormData {
  debtControlId: number;
  debtDescription: string;
  oldDebtDescription: string;
}

export const DebtDescriptionMaster: React.FC = () => {
  const [formData, setFormData] = useState<IFormData>({
    debtControlId: 0,
    debtDescription: "",
    oldDebtDescription: "",
  });

  const [mode] = useState<"add" | "edit">("edit");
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

  // const [debtDescriptionMasterData, setDebtDescriptionMasterData] = useState<
  //   IDebtControlMaster[]
  // >([]);

  const [submited, setSubmited] = useState<boolean>(false);

  const { showLoading, hideLoading } = useLoading();
  const { success, error } = useToast();
  useEffect(() => {
    handleGetData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetData = () => {
    showLoading();
    MasterService.getDebtDescriptionMaster()
      .then((res) => {
        // setDebtDescriptionMasterData(res);

        const latest = res[0];
        // ถ้ามีข้อมูล ให้ใช้ debtDescription ของตัวล่าสุด
        setFormData({
          debtControlId: latest ? latest.debtControlId : 0,
          debtDescription: latest ? latest.debtDescription : "",
          oldDebtDescription: latest ? latest.debtDescription : "",
        });

        hideLoading();
      })
      .catch((err) => { hideLoading(); })
      .finally(() => { });
  };

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {

    setSubmited(true)

    if (!formData.debtDescription) {
      return
    }
    // if (formData.debtDescription === null || formData.debtDescription === "") {
    //   error({ title: "กรุณากรอกข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ" })
    //   return;
    // }

    showLoading();
    const payload: IDebtDescriptionMasterPayload = {
      debtControlId: 0,
      debtDescription: "",
      financialInstituteId: 0,
      isActive: false,
    };

    if (mode === "add") {
      payload.debtDescription = formData.debtDescription;

      MasterService.postDebtDescriptionMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          hideLoading();
          handleGetData();
        })
        .catch((err) => {
          hideLoading();
          error({ title: err.error })
        })
    } else {
      payload.debtControlId = formData.debtControlId;
      payload.isActive = editTarget.isActive;
      payload.debtDescription = formData.debtDescription;

      MasterService.putDebtDescriptionMaster(payload)
        .then(() => {
          success({ title: "บันทึกข้อมูลสำเร็จ" })
          hideLoading();
          handleGetData();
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
        <BaseForm label="ข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ" required={true}>
          <div className="w-full">
            <InputTextArea
              value={formData.debtDescription}
              onChange={(e) => handleChange("debtDescription", e)}
              placeholder="กรอกข้อมูลหนี้ที่กำหนดให้มีการรับประกันการชำระ"
              autoSize={{ minRows: 18, maxRows: 18 }}
              required
              submited={submited}
            // style={{ fontFamily: "IBM Plex Sans Thai" }}
            />

            <div className="ml-auto flex space-x-4 w-[200px] h-[40px] mt-5 mb-5">
              <Button
                text="ยกเลิก"
                bgColor="#6C757E"
                textColor="white"
                className="p-[12px] w-[70px] text-[16px]"
                onClick={() => {
                  handleChange("debtDescription", formData.oldDebtDescription);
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
