import React, { useEffect, useRef, useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import { IBaacBranchMaster } from "../../../model/master/masterdata.model";
import RequestFormService from "../../../service/requestform.service";
import BaseForm from "../../../component/ui/baseform.component";
import Dropdown from "../../../component/ui/dropdown.component";
import DatePicker from "../../../component/ui/datepicker.component";
import { IRegistrationGetEditResponse } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import InputText from "../../../component/ui/inputtext.component";
import { INPUT_CONTROL } from "../../../const/requestform.const";

interface IErrorMessage {
  branchId?: string;
  createDate?: string;
}

interface Props {
  value: IRegistrationGetEditResponse;
  mode?: "edit" | "view";
  onChange?: (data: IRegistrationGetEditResponse) => void;
  id?: number[]
  submited?: boolean
  isEdit: boolean
  status?: number
  lps?: boolean
}

export const Approvalrequestform: React.FC<Props> = ({
  onChange,
  mode,
  value,
  id,
  submited,
  isEdit,
  status = 0,
  lps
}) => {
  const [branchDropDown, setBranchDropDown] = useState<IBaacBranchMaster[]>([]);
  const [placeDropDown, setPlaceDropDown] = useState<IBaacBranchMaster[]>([]);

  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (
    key: keyof IRegistrationGetEditResponse,
    valueInput: any
  ) => {
    onChange?.({ ...value, [key]: valueInput })
  };

  const isSyncingFromParent = useRef(false);

  // useEffect(() => {
  //   handleGetData();
  // }, []);


  useEffect(() => {
    if (!value) return;
    if (!value.branchId) return;
    if (!branchDropDown || branchDropDown.length === 0) return;

    const current = (value.createAt ?? "").trim();
    if (current !== "") return;

    const branch = branchDropDown.find(
      (b) => b.baacBranchId === value.branchId
    );

    if (branch?.branchName) {
      onChange?.({
        ...value,
        createAt: branch.branchName,
      });
    }
  }, [value.branchId, value.createAt, branchDropDown]);

  useEffect(() => {
    handleGetData();
  }, [id]);





  // useEffect(() => {

  //   if (isSyncingFromParent.current) {
  //     isSyncingFromParent.current = false;
  //     return;
  //   }
  //   onChange?.(formData as IRegistrationGetEditResponse);
  // }, [formData]);

  const handleGetData = () => {
    if (id && id.length > 0) {
      id.forEach((itemId) => {
        RequestFormService.getRegistrationCreate(itemId, undefined, undefined, "branch")
          .then((res) => {
            setBranchDropDown(res.baacBranchMasterClass);
            setPlaceDropDown(res.baacBranchMasterClass);
          })
          .catch(() => { });
      })
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 mx-3">
        <BaseForm required={true} label="สาขา">
          <div className="w-full">
            <Dropdown
              data={branchDropDown}
              value={value.branchId}
              onChange={(val) => handleChange("branchId", val)}
              labelKey="branchName"
              valueKey="baacBranchId"
              required
              lpssubmited={lps}
              submited={submited}
              disabled
            />
          </div>
        </BaseForm>

        <BaseForm required={true} label="สถานที่จัดทำ">
          <div className="w-full">
            <InputText
              placeholder="สถานที่จัดทำ"
              value={value.createAt}
              maxLength={51}
              onChange={(e) =>
                handleChange("createAt", e)
              }
              required
              submited={submited}
              lpssubmited={lps}
              disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
            />
          </div>
        </BaseForm>

        <BaseForm required={true} label="วันที่จัดทำ">
          <div className="w-full">
            <DatePicker
              pickerType="date"
              value={value.dateOfIssue}
              onChange={(val) =>
                handleChange(
                  "dateOfIssue",
                  val
                    ? val.startOf("day").format("YYYY-MM-DDTHH:mm:ssZ")
                    : undefined
                )
              }
              onClear={() => {
                handleChange("dateOfIssue", undefined);
              }}
              required
              submited={submited}
              lpssubmited={lps}
              disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
              minDate={dayjs().startOf("day")}
            />
          </div>
        </BaseForm>
      </div>
    </>
  );
};
