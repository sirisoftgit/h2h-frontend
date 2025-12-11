import React, { useEffect, useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import DatePicker from "../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";
import Dropdown from "../../component/ui/dropdown.component";
import { IBaacBranchMaster } from "../../model/master/masterdata.model";
import MasterService from "../../service/master.service";
import RequestFormController from "../../controller/requestform.controller";
import RequestFormService from "../../service/requestform.service";
import { IRegistrationCreate } from "../../model/request-form/approvalrequest.model";

interface IFormData {
  branchName: string;
  placeName: string;
  days: string;
}

interface IErrorMessage {
  branchName?: string;
  placeName?: string;
  days?: string;
}

interface IMockBranch {
  value: string;
  label: string;
}

interface IMockPlace {
  value: string;
  label: string;
}
interface Props {
  onChange?: (data: any) => void;
}
export const Approvalrequestform: React.FC<Props> = ({ onChange }) => {
  const [branchDropDown, setBranchDropDown] = useState<IBaacBranchMaster[]>([]);
  const [placeDropDown, setPlaceDropDown] = useState<IBaacBranchMaster[]>([]);

  const [formData, setFormData] = useState<IFormData>({
    branchName: "",
    placeName: "",
    days: "",
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };
  useEffect(() => {
    handleGetData();
    onChange?.(formData);
  }, [formData]);

  const handleGetData = () => {
    RequestFormService.getRegistrationCreate()
      .then((res) => {
        console.log("Branch: ", res);
        setBranchDropDown(res.baacBranchMasterClass);
        setPlaceDropDown(res.baacBranchMasterClass);
      })
      .catch(() => {});
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 mx-3">
        <BaseForm required label="สาขา">
          <div className="w-full">
            <Dropdown
              data={branchDropDown}
              value={formData.branchName ?? undefined}
              onChange={(val) => handleChange("branchName", val)}
              labelKey="branchName"
              valueKey="baacBranchId"
            />
          </div>
        </BaseForm>

        <BaseForm required label="สถานที่จัดทำ">
          <div className="w-full">
            <Dropdown
              data={placeDropDown}
              value={formData.placeName ?? undefined}
              onChange={(val) => handleChange("placeName", val)}
              labelKey="branchName"
              valueKey="baacBranchId"
            />
          </div>
        </BaseForm>

        <BaseForm required label="วันที่จัดทำ">
          <div className="w-full">
            <DatePicker
              pickerType="date"
              value={formData.days}
              onChange={(val: Dayjs | null) =>
                handleChange("days", val?.format("YYYY-MM-DD") ?? "")
              }
              placeholder="วันที่จัดทำ"
              onClear={() => {
                handleChange("days", undefined);
              }}
            />
          </div>
        </BaseForm>
      </div>
    </>
  );
};
