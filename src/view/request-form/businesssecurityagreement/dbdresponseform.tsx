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
}
export const DBDresponseform: React.FC<Props> = ({ onChange , value }) => {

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
              value={value?.dbdRequestFormNumber?.toString() ?? undefined}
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
              value={value?.dbdCollateralContractNumber?.toString() ?? undefined}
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
              value={value?.statusName ?? undefined}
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
              value={value?.dbdRejectReason ?? undefined}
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
              value={DateService.date(value?.dbdRegisterationDate??"") ?? undefined}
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
