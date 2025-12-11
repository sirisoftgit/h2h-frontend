import React, { useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import InputDropdown from "../../component/ui/inputdropdown.component";
import DatePicker from "../../component/ui/datepicker.component";
import  { Dayjs } from "dayjs"; 


export const Approvalrequestform: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);


  const handleDateChange = (date: Dayjs | null, dateString: string | string[]) => {
    setSelectedDate(Array.isArray(dateString) ? dateString[0] : dateString);
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 mx-3">
        <BaseForm required label="สาขา">
          <div className="w-full">
            <InputDropdown options={[{ label: "ธ.ก.สาขาประจวบคีรีขันธ์", value: "1" }]} />
          </div>
        </BaseForm>

        <BaseForm required label="สถานที่จัดทำ">
          <div className="w-full">
            <InputDropdown options={[{ label: "ธ.ก.สาขาประจวบคีรีขันธ์", value: "1" }]} />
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
