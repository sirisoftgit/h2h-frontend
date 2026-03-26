import { useEffect, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import Dropdown from "../../../component/ui/dropdown.component";
import RequestFormService from "../../../service/requestform.service";
import {
  IRm1Props,
  IRm2Props,
  IinsuranceProps,
} from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { useToast } from "../../../component/ui/toastnotify.component";
import { IEmployee } from "../../../model/employee.model";
import { INPUT_CONTROL } from "../../../const/requestform.const";


interface Props {
  value?: Partial<IinsuranceProps>;
  onChange: React.Dispatch<React.SetStateAction<Partial<IinsuranceProps>>>;
  id?: number[]
  cbsLoanProductTypeId?: number
  cbsLoanProductSubTypeId?: number
  isEdit: boolean
  status?: number
  submited?: boolean
  lps?: boolean
}
export const Insuranceform: React.FC<Props> = ({ value = {}, onChange, id, cbsLoanProductTypeId, cbsLoanProductSubTypeId, isEdit, status = 0, submited, lps = false }) => {

  const { success, error } = useToast();

  const [rm2DropDown, setRm2DropDown] = useState<
    IRm2Props[]
  >([]);


  useEffect(() => {

    handleGetData();
    // if (value) {
    //   isSyncingFromParent.current = true;
    //   setFormData(value);
    // }
  }, [value]);


  const handleGetData = () => {
    if (id && id.length > 0) {
      id.forEach((itemId) => {
        RequestFormService.getRegistrationCreate(itemId)
          .then((res) => {
            let rm2List: IRm2Props[] = res.rm2 || [];
            const rm2 = value?.assignedRM2;
            if (rm2?.employeeId) {
              const found = rm2List.some(
                (item) => item.employeeId === rm2.employeeId
              );

              if (!found) {
                const newRm1: IRm2Props = {
                  employeeId: rm2.employeeId,
                  employeeName: rm2.firstnameTh + ' ' + rm2.lastnameTh,
                  employeePosition: { name: rm2.jobName },
                };

                rm2List = [...rm2List, newRm1];

              }
            }

            setRm2DropDown(rm2List);


            console.log("rm2List", rm2DropDown)

            let rm1List: IRm1Props[] = res.rm1 || [];

            const witness = value?.witness_1;

            if (witness?.employeeId) {
              const found = rm1List.some(
                (item) => item.employeeId === witness.employeeId
              );

              if (!found) {
                const newRm1: IRm1Props = {
                  employeeId: witness.employeeId,
                  employeeName: witness.firstnameTh + ' ' + witness.lastnameTh,
                  employeePosition: { name: witness.jobName },
                };

                rm1List = [...rm1List, newRm1];
              }
            }

            setRm1DropDown(rm1List);
          })
          .catch((err) => {
            error({ title: err.error });
          });
      })
    }
  };



  const [rm1DropDown, setRm1DropDown] =
    useState<IRm1Props[]>([]);


  // const [errorMessage, setErrorMessage] = useState<Partial<IErrorMessage>>({});

  const handleChange = (path: string | string[], valueInput: any) => {
    const keys = Array.isArray(path) ? path : [path];

    onChange((prev) => {
      const updated: any = { ...(prev ?? {}) };
      let current: any = updated;

      for (let i = 0; i < keys.length - 1; i++) {
        const k = keys[i];
        current[k] = typeof current[k] === "object" && current[k] ? { ...current[k] } : {};
        current = current[k];
      }

      current[keys[keys.length - 1]] = valueInput;
      return updated;
    });
  };

  const fullNameRaw = `${value.assignedRM1?.prefixTh ?? ""} ${value.assignedRM1?.firstnameTh ?? ""} ${value.assignedRM1?.lastnameTh ?? ""}`;

  const fullName = fullNameRaw.trim() === "" ? "" : fullNameRaw;

  const Is = cbsLoanProductTypeId === 10 && cbsLoanProductSubTypeId === 46 || cbsLoanProductTypeId === 3 && cbsLoanProductSubTypeId === 23

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 mx-3">
      <BaseForm label="ชื่อผู้รับหลักประกัน" required={true}>
        <div className="w-full">
          <Dropdown
            data={rm2DropDown}
            value={value.assignedRm2 ?? undefined}
            onChange={(val) =>
              handleChange("assignedRm2", val)
            }
            labelKey="employeeName"
            valueKey="employeeId"
            render={(item) => item.employeeName}
            required
            submited={submited}
            lpssubmited={lps}
            placeholder="ระบุชื่อผู้รับหลักประกัน"
            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
          />
        </div>
      </BaseForm>

      <BaseForm label="ตำแหน่งผู้รับหลักประกัน">
        <div className="w-full">
          <Dropdown
            data={rm2DropDown}
            value={value.assignedRm2 ?? undefined}
            onChange={(val) => handleChange("assignedRm2", val)}
            labelKey="employeeName"
            valueKey="employeeId"
            placeholder="ระบุชื่อผู้รับหลักประกัน"
            render={(data) => {
              return data.employeePosition?.name
            }}
            disabled
          />
        </div>
      </BaseForm>
      <BaseForm label="ชื่อพยานและผู้รับรอง (1)" required={true}>
        <div className="w-full">
          <Dropdown
            data={rm1DropDown}
            value={value.witness1 ?? undefined}
            onChange={(val) => handleChange("witness1", val)}
            labelKey={"employeeName"}
            valueKey="employeeId"
            required
            submited={submited}
            lpssubmited={lps}
            placeholder="ระบุชื่อพยานและผู้รับรอง"
            disabled={(!isEdit) || (INPUT_CONTROL.DISABLED_RM1.includes(status))}
          />
        </div>
      </BaseForm>
      <BaseForm label="ชื่อพยานและผู้รับรอง (2)">
        <div className="w-full">
          <InputText
            placeholder="ชื่อพยานและผู้รับรอง (2)"
            value={fullName}
            maxLength={51}
            // onChange={(e) => handleChange("assignedRM1", e)}
            disabled
          />
        </div>
      </BaseForm>

      {!Is && Is && (
        <BaseForm label="คู่สมรสผู้ให้หลักประกัน">
          <div className="w-full">
            <InputText
              placeholder="คู่สมรสผู้ให้หลักประกัน"
              value={value?.collacteralOwnerPartner ?? undefined}
              // onChange={(e) => handleChange("assignedRM1", e)}
              disabled
            />
          </div>
        </BaseForm>
      )}
    </div>
  );
};
