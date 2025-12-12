import { useRef, useState } from "react";
import { Button } from "../../../component/ui/button.component";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import { COLORS } from "../../../const/color.const";
import { IdentificationDocument } from "./identificationdocument";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";
import BaseForm from "../../../component/ui/baseform.component";
import UploadArea from "../../../component/ui/filesdragger.component";
import { UploadSession } from "../../../component/ui/uploadsession.component";
import { IFileInfo } from "../../../model/file.model";

const FileAttachment: React.FC = () => {

  const identificationOldFiles:IFileInfo[] = [{
    name: "1",
    link: "1",
    isDelete: false,
    file: undefined
  },{
    name: "2",
    link: "2",
    isDelete: false,
    file: undefined
  }]
  const identificationRef = useRef<any>(null);

  const popupRef = useRef<IPopupRef>(null);

  const handlePopup = () => {
    popupRef.current?.openPopup();
  };

  const handleSave = () => {
    console.log(identificationRef.current?.getNewFiles());
    popupRef.current?.closePopup();
  };
  return (
    <div>
      <Layout header="แนบไฟล์สัญญาหลักประกัน">
        <>
          <PopupDialog
            header="ยืนยันการบันทึก"
            ref={popupRef}
            onClose={() => { }}
          >
            <div className="flex mt-6 space-x-4 mx-8 mb-4">
              <div className="ml-auto flex space-x-4">
                <Button
                  text="ยกเลิก"
                  bgColor={`${COLORS.BLACK[500]}`}
                  textColor="white"
                  className="p-[12px] text-[16px]"
                  onClick={() => {
                    popupRef.current?.closePopup();
                  }}
                />
                <Button
                  text="บันทึก"
                  className="p-[12px] text-[16px]  min-w-[100px]"
                  onClick={() => handleSave()}
                />
              </div>
            </div>
          </PopupDialog>

          <div className="space-y-[1.5rem]">
            <Panel header="เอกสารยืนยันตัวตน">
              <BaseForm
                label={"Dynamic Text"}
                required
              >
                <UploadSession ref={identificationRef} initialFiles={identificationOldFiles}/>
              </BaseForm>
            </Panel>
          </div>
          <div className="space-y-8">
            <div className="grid mt-6 space-x-4">
              <div className="ml-auto flex space-x-4">
                <div className=" w-[130px] h-[34px]">
                  <Button
                    text="ยกเลิก"
                    bgColor={`${COLORS.BLACK[500]}`}
                    textColor="white"
                    className="p-[12px] text-[16px]"
                  />
                </div>
                <div className=" w-[130px] h-[34px]">
                  <Button
                    text="บันทึกร่าง"
                    bgColor="#ffe0b2"
                    textColor="#f17e1c"
                    className="p-[12px] text-[16px]"
                  />
                </div>
                <div className=" w-[130px] h-[34px]">
                  <Button
                    text="บันทึก"
                    className="p-[12px] text-[16px]"
                    onClick={() => handlePopup()}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      </Layout>
    </div>
  );
};

export default FileAttachment;
