import React, { useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import DatePicker from "../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";
import Dropdown from "../../component/ui/dropdown.component";

interface IFormData {
  branch: string;
  branchId: number;
  placeId: number;
  place: string;
}

interface IErrorMessage {
  branch?: string;
  place?: string;
  branchId?: string;
  placeId?: string;
}

interface IMockBranch {
  value: string;
  label: string;
}

interface IMockPlace {
  value: string;
  label: string;
}
export const Approvalrequestform: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const handleDateChange = (
    date: Dayjs | null,
    dateString: string | string[]
  ) => {
    setSelectedDate(Array.isArray(dateString) ? dateString[0] : dateString);
  };

  const [branchDropDown, setBranchDropDown] = useState<IMockBranch[]>([
    { value: "001", label: "ธ.ก.สาขาประจวบคีรีขันธ์" },
    { value: "002", label: "ธ.ก.สาขาหัวหิน" },
    { value: "003", label: "ธ.ก.สาขาบางสะพาน" },
    { value: "004", label: "ธ.ก.สาขาชะอำ" },
    { value: "005", label: "ธ.ก.สาขาเมืองเพชรบุรี" },
  ]);

  const [placeDropDown, setPlaceDropDown] = useState<IMockPlace[]>([
    { value: "001", label: "สำนักงานใหญ่" },
    { value: "002", label: "สำนักงานใหญ่ (กรุงเทพฯ)" },
    { value: "003", label: "ส่วนกลาง" },
    { value: "004", label: "สำนักงานใหญ่ธนาคาร" },
  ]);

  const [formData, setFormData] = useState<IFormData>({
    branch: "",
    place: "",
    branchId: 0,
    placeId: 0,
  });
  const [errorMessage, setErrorMessage] = useState<IErrorMessage>({});

  const handleChange = (key: keyof IFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errorMessage[key]) {
      setErrorMessage((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 mx-3">
        <BaseForm required label="สาขา">
          <div className="w-full">
            <Dropdown
              data={branchDropDown}
              value={formData.branchId ?? undefined}
              onChange={(val) => handleChange("branch", val)}
              labelKey="label"
              valueKey="value"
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
              onChange={handleDateChange}
              value={selectedDate}
              placeholder="วันที่จัดทำ"
            />
          </div>
        </BaseForm>
      </div>
    </>
  );
};
