import { useRef } from "react";
import { Button } from "../../../component/ui/button.component";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import { COLORS } from "../../../const/color.const";
import { IdentificationDocument } from "./identificationdocument";
import PopupDialog, {
  IPopupRef,
} from "../../../component/ui/popupdialog.component";

const FileAttachment: React.FC = () => {
  const popupRef = useRef<IPopupRef>(null);

  const handlePopup = () => {
    popupRef.current?.openPopup();
  };

  const handleSave = () => {
    console.log();
    popupRef.current?.closePopup();
  };
  return (
    <div>
      <Layout header="แนบไฟล์สัญญาหลักประกัน">
        <>
          <PopupDialog
            header="ยืนยันการบันทึก"
            ref={popupRef}
            onClose={() => {}}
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

          <div className="space-y-8">
            <Panel header="เอกสารยืนยันตัวตน">
              <IdentificationDocument />
            </Panel>

            <Panel header="เอกสารสัญญาหลักประกันทางธุรกิจ">???</Panel>

            <Panel header="เอกสารแนบท้าย">???</Panel>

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
                    bgColor={`${COLORS.YELLOWW[300]}`}
                    textColor={`${COLORS.RED[500]}`}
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
