import { useEffect, useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import InputText from "../../component/ui/inputtext.component";


export const DBDresponseform: React.FC = () => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 mx-3"> 
        <BaseForm label="เลขที่คำขอ">
          <div className="w-full ">
            <InputText
              placeholder="เลขที่คำขอ"
              value={""}
              maxLength={11}
              disabled={true}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>

        <BaseForm label="เลขที่สัญญาหลักประกัน">
          <div className="w-full">
            <InputText
              placeholder="เลขที่สัญญาหลักประกัน"
              value={""}
              maxLength={11}
               disabled={true}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>

        <BaseForm label="สถานะคำขอ">
          <div className="w-full ">
            <InputText
              placeholder="สถานะคำขอ"
              value={""}
              maxLength={11}
               disabled={true}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>

        <BaseForm label="เหตุผลคำขอถูกปฏิเสธ">
          <div className="w-full">
            <InputText
              placeholder="เหตุผลคำขอถูกปฏิเสธ"
              value={""}
              maxLength={11}
               disabled={true}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>

        <BaseForm label="วันที่พิจารณา">
          <div className="w-full ">
            <InputText
              placeholder="วันที่พิจารณา"
              value={""}
              maxLength={11}
               disabled={true}
              onChange={(val: string) => {}}
            />
          </div>
        </BaseForm>
      </div>
    </>
  );
};