import React, { useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import InputDropdown from "../../component/ui/inputdropdown.component";
import InputText from "../../component/ui/inputtext.component";
import DatePicker from "../../component/ui/datepicker.component";
import { Dayjs } from "dayjs";

export const Customercreditform: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const handleDateChange = (date: Dayjs | null, dateString: string | string[]) => {
    setSelectedDate(Array.isArray(dateString) ? dateString[0] : dateString);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 mx-3">
     <BaseForm required label="เจ้าหนี้ตามหนังสือสค้ำประกัน">
          <div className="w-full">
            <InputText
              placeholder="เจ้าหนี้ตามหนังสือสค้ำประกัน"
              value={""}
              maxLength={11}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>
         <BaseForm required label="เลขบัญชีเงินกู้">
          <div className="w-full">
            <InputText
              placeholder="เลขบัญชีเงินกู้"
              value={""}
              maxLength={11}
              onChange={(val: string) => {}}
              disabled
            />
          </div>
        </BaseForm>

      <BaseForm required label="วันที่เปิดบัญชีเงินกู้">
        <div className="w-full">
          <DatePicker
            pickerType="date"
            onChange={handleDateChange}
            value={selectedDate}
            placeholder="เลือกวันที่เปิดบัญชีเงินกู้"
          />
        </div>
      </BaseForm>
         <BaseForm label="Credit Limit (บาท)">
          <div className="w-full">
            <InputText
              placeholder="100,000.00"
              value={""}
              maxLength={11}
              disabled={true}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>
         <BaseForm  label="จำนวนเงิน">
          <div className="w-full">
            <InputText
              placeholder="หนึ่งแสนบาท"
              value={""}
              maxLength={11}
              disabled={true}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>
         <BaseForm required label="อัตราดอกเบี้ย">
          <div className="w-full">
            <InputText
              placeholder="6.2955 %"
              value={""}
              maxLength={11}
              disabled={true}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>
    
    </div>
  );
};
