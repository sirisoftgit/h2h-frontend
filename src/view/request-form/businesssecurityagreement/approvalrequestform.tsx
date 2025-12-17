import React, { useEffect, useRef, useState } from "react";
import { Dayjs } from "dayjs";
import { IBaacBranchMaster } from "../../../model/master/masterdata.model";
import RequestFormService from "../../../service/requestform.service";
import BaseForm from "../../../component/ui/baseform.component";
import Dropdown from "../../../component/ui/dropdown.component";
import DatePicker from "../../../component/ui/datepicker.component";
import { IRegistrationGetEditResponse } from "../../../model/request-form/insuranceregistration/insuranceregistration";

interface IErrorMessage {
  branchId?: string;
  createDate?: string;
}

interface Props {
  value?: IRegistrationGetEditResponse | null;
  mode?: string;
  onChange?: (data: IRegistrationGetEditResponse | null) => void;
}

export const Approvalrequestform: React.FC<Props> = ({
  onChange,
  mode,
  value,
}) => {
  const [branchDropDown, setBranchDropDown] = useState<IBaacBranchMaster[]>([]);
  const [placeDropDown, setPlaceDropDown] = useState<IBaacBranchMaster[]>([]);

  const [formData, setFormData] = useState<IRegistrationGetEditResponse | null>(
    null
  );

  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (
    key: keyof IRegistrationGetEditResponse,
    value: any
  ) => {
    setFormData((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const isSyncingFromParent = useRef(false);

  useEffect(() => {
    handleGetData();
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
    onChange?.(formData ?? null);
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
              value={formData?.branchId}
              onChange={(val) => handleChange("branchId", val)}
              labelKey="branchName"
              valueKey="baacBranchId"
            />
          </div>
        </BaseForm>

        <BaseForm required label="สถานที่จัดทำ">
          <div className="w-full">
            <Dropdown
              data={branchDropDown}
              value={formData?.branchId}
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
              value={formData?.createDate}
              onChange={(val) =>
                handleChange(
                  "createDate",
                  val
                    ? val.startOf("day").format("YYYY-MM-DDTHH:mm:ssZ")
                    : undefined
                )
              }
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
