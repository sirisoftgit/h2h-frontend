import BaseForm from "../../../component/ui/baseform.component";
import {SubUploadField} from "./subidentificationdocumnet.tsx/uploadfield";

export const IdentificationDocument: React.FC = () => {
  return (
    <>
      <BaseForm
        label="หนังสือรับรองหน่วยงานภาครัฐที่ออกโดยกระทรวงการคลัง หรือสำเนาหนังสือแต่งตั้งหัวหน้าหน่วยงาน"
        required
      >
        <SubUploadField />
      </BaseForm>

      <BaseForm label="รายงานการประชุม" required>
        <SubUploadField />
      </BaseForm>

      <BaseForm
        label="บัตรประจำตัวข้าราชการ และบัตรประจำตัวประชาชนของผู้มีอำนาจลงนาม"
        required
      >
        <SubUploadField />
      </BaseForm>

      <BaseForm
        label="หนังสือมอบอำนาจ และบัตรประชาชนของผู้รับมอบอำนาจ (ถ้ามี)"
        required
      >
        <SubUploadField />
      </BaseForm>
    </>
  );
};
