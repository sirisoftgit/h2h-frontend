import React, { useEffect, useRef, useState } from "react";
import { Dayjs } from "dayjs";
import { IBaacBranchMaster } from "../../../model/master/masterdata.model";
import RequestFormService from "../../../service/requestform.service";
import BaseForm from "../../../component/ui/baseform.component";
import Dropdown from "../../../component/ui/dropdown.component";
import DatePicker from "../../../component/ui/datepicker.component";

interface IFormData {
  branchId: string;
  createDate: string;
}

interface IErrorMessage {
  branchId?: string;
  createDate?: string;
}

interface Props {
  value?: Partial<IFormData>;
  mode?: string | undefined;
  onChange?: (data: IFormData) => void;
}
export const Approvalrequestform: React.FC<Props> = ({
  onChange,
  mode,
  value,
}) => {
  const [branchDropDown, setBranchDropDown] = useState<IBaacBranchMaster[]>([]);
  const [placeDropDown, setPlaceDropDown] = useState<IBaacBranchMaster[]>([]);

  const [formData, setFormData] = useState<Partial<IFormData>>({});

  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };
  const isSyncingFromParent = useRef(false);

  useEffect(() => {
    handleGetData()
  }, []);
  useEffect(() => {
    if (value) {
      isSyncingFromParent.current = true;
      setFormData(value);
    }
  }, [value]);

  useEffect(() => {
    if (isSyncingFromParent.current) {
      isSyncingFromParent.current = false;
      return;
    }
    onChange?.(formData as IFormData);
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
              value={formData.branchId ?? undefined}
              onChange={(val) => handleChange("branchId", val)}
              labelKey="branchName"
              valueKey="baacBranchId"
            />
          </div>
        </BaseForm>

        <BaseForm required label="สถานที่จัดทำ">
          <div className="w-full">
            <Dropdown
              data={placeDropDown}
              value={formData.branchId ?? undefined}
              onChange={(val) => handleChange("branchId", val)}
              labelKey="branchName"
              valueKey="baacBranchId"
            />
          </div>
        </BaseForm>

        <BaseForm required label="วันที่จัดทำ">
          <div className="w-full">
            <DatePicker
              pickerType="date"
              value={formData.createDate}
              onChange={(val: Dayjs | null) =>
                handleChange("createDate", val?.format("YYYY-MM-DD") ?? "")
              }
              placeholder="วันที่จัดทำ"
              onClear={() => {
                handleChange("createDate", undefined);
              }}
            />
          </div>
        </BaseForm>
      </div>
    </>
  );
};
