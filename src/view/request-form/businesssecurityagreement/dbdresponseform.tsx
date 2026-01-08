import { useEffect, useState } from "react";
import BaseForm from "../../../component/ui/baseform.component";
import InputText from "../../../component/ui/inputtext.component";
import { IDbd } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import DateService from "../../../service/date.service";


interface IFormData {
  requestNumber: string;
  collateralNumber: string;
  status: string;
  rejected: string;
  considerationDate: string;
}
interface IErrorMessage {
  requestNumber?: string;
  collateralNumber?: string;
  status?: boolean;
  rejected?: string;
  considerationDate?: string;
}
interface Props {
  onChange?: (data: any) => void;
  value?: Partial<IDbd>;
  status?: number;
}
export const DBDresponseform: React.FC<Props> = ({ onChange, value, status = 0 }) => {

  // const [formData, setFormData] = useState<IFormData>({
  //   requestNumber: "",
  //   collateralNumber: "",
  //   status: "",
  //   rejected: "",
  //   considerationDate: "",
  // });

  // const [dbd, setdbd] = useState<IDbd>({});

  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  // const handleChange = (key: keyof IDbd, value: any) => {
  //   setdbd((prev) => ({ ...prev, [key]: value }));
  // };
  useEffect(() => {
    onChange?.(value);
  }, [value]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3">
        <BaseForm label="เลขที่คำขอ">
          <div className="w-full ">
            <InputText
              placeholder="เลขที่คำขอ"
              value={
                [11 ,13, 14].includes(status)
                  ? value?.dbdRequestFormNumber?.toString() ?? undefined
                  : undefined
              }
              maxLength={51}
              // onChange={(e) => handleChange("requestFormNumber", e)}
              disabled
            />
          </div>
        </BaseForm>

        <BaseForm label="เลขที่สัญญาหลักประกัน">
          <div className="w-full">
            <InputText
              placeholder="เลขที่สัญญาหลักประกัน"
              value={
                [13, 14].includes(status)
                  ? value?.dbdCollateralContractNumber?.toString() ?? undefined
                  : undefined
              }
              maxLength={51}
              // onChange={(e) => handleChange("dbdContractnumber", e)}
              disabled
            />
          </div>
        </BaseForm>

        <BaseForm label="สถานะคำขอ">
          <div className="w-full ">
            <InputText
              placeholder="สถานะคำขอ"
              value={ [13, 14].includes(status) ? value?.statusName ?? undefined : undefined}
              maxLength={51}
              // onChange={(e) => handleChange("statusName", e)}
              disabled
            />
          </div>
        </BaseForm>

        <BaseForm label="เหตุผลคำขอถูกปฏิเสธ">
          <div className="w-full">
            <InputText
              placeholder="เหตุผลคำขอถูกปฏิเสธ"
              value={ [13, 14].includes(status) ? value?.dbdRejectReason ?? undefined : undefined}
              maxLength={51}
              // onChange={(e) => handleChange("dbdRejectReason", e)}
              disabled
            />
          </div>
        </BaseForm>

        <BaseForm label="วันที่พิจารณา">
          <div className="w-full ">
            <InputText
              placeholder="วันที่พิจารณา"
              value={[13, 14].includes(status) ?  DateService.date(value?.dbdRegisterationDate ?? "") ?? undefined : undefined} 
              maxLength={51}
              // onChange={(e) => handleChange("dbdRegistrationDate", e)}
              disabled
            />
          </div>
        </BaseForm>
      </div>
    </>
  );
};
