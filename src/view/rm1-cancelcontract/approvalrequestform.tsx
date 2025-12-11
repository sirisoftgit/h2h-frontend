import React, { useEffect, useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import DatePicker from "../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";
import Dropdown from "../../component/ui/dropdown.component";
import { IBaacBranchMaster } from "../../model/master/masterdata.model";
import MasterService from "../../service/master.service";
import { IBaacBranchMasterCreate } from "../../model/request-form/approvalrequest.model";

interface IFormData {
  branchName: string;
  placeId: number;
  place: string;
  days: string;
}

interface IErrorMessage {
  branchName?: string;
  place?: string;
  placeId?: string;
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
  const [branchDropDown, setBranchDropDown] = useState<
    IBaacBranchMasterCreate[]
  >([]);
  const [placeDropDown, setPlaceDropDown] = useState<IMockPlace[]>([
    { value: "001", label: "สำนักงานใหญ่" },
    { value: "002", label: "สำนักงานใหญ่ (กรุงเทพฯ)" },
    { value: "003", label: "ส่วนกลาง" },
    { value: "004", label: "สำนักงานใหญ่ธนาคาร" },
  ]);

  const [formData, setFormData] = useState<IFormData>({
    branchName: "",
    place: "",
    placeId: 0,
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
    MasterService.getBaacBranchMasterCreateDropdown()
      .then((res) => {

        console.log("Branch: ",res)
        // setBranchDropDown(res);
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
              labelKey="baacProvinceOffice"
              valueKey="baacProvinceOffice"
            />
          </div>
        </BaseForm>

        <BaseForm required label="สถานที่จัดทำ">
          <div className="w-full">
            <Dropdown
              data={placeDropDown}
              value={formData.placeId ?? undefined}
              onChange={(val) => handleChange("place", val)}
              labelKey="label"
              valueKey="value"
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
