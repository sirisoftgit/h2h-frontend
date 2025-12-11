import BaseForm from "../../component/ui/baseform.component";
import InputDropdown from "../../component/ui/inputdropdown.component";
import InputText from "../../component/ui/inputtext.component";
import { Button } from "../../component/ui/button.component";
import { COLORS } from "../../const/color.const";

export const DepositForm = () => {
  return (
    <div className="p-6 flex justify-center">
      <div className="w-full max-w-[900px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <BaseForm label="ประเภทของบัญชีเงินฝาก *">
            <InputDropdown options={[]} placeholder="บัญชีฝากออมทรัพย์" />
          </BaseForm>

          <BaseForm label="เลขที่บัญชีเงินฝาก *">
            <InputText placeholder="เลขที่บัญชีเงินฝาก" />
          </BaseForm>

          <BaseForm label="ชื่อผู้มีบัญชีร่วม *">
            <InputDropdown options={[]} placeholder="เลือกชื่อ" />
          </BaseForm>

          <BaseForm label="สาขาที่เปิดบัญชีเงินฝาก *">
            <InputDropdown options={[]} placeholder="เลือกสาขา" />
          </BaseForm>

          <BaseForm label="มูลค่าหลักประกัน (บาท) *">
            <InputText placeholder="0.00" />
          </BaseForm>

          <BaseForm label="จำนวนเงินที่ใช้เป็นหลักประกัน *">
            <InputText placeholder="0.00" />
          </BaseForm>
        </div>

        {/* ปุ่มด้านล่าง */}
        <div className="flex mt-6 space-x-4 mx-8 mb-4">
          <div className="ml-auto flex space-x-4">
            <Button
              text="ยกเลิก"
              bgColor={`${COLORS.BLACK[500]}`}
              textColor="white"
              className="p-[12px] text-[16px]"
              onClick={() => {
             
              }}
            />
          </div>
          <div className="w-[120px] h-[35px]">
            <Button text="บันทึก" bgColor="#4CAF50" textColor="#FFFFFF" />
          </div>
        </div>
      </div>
    </div>
  );
};
