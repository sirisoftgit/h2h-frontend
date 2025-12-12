import BaseForm from "../../../component/ui/baseform.component";
import {UploadSession} from "../../../component/ui/uploadsession.component";

export const IdentificationDocument: React.FC = () => {
  return (
    <>
      <BaseForm
        label="หนังสือรับรองหน่วยงานภาครัฐที่ออกโดยกระทรวงการคลัง หรือสำเนาหนังสือแต่งตั้งหัวหน้าหน่วยงาน"
        required
      >
       
      </BaseForm>

      <BaseForm label="รายงานการประชุม" required>
        
      </BaseForm>

      <BaseForm
        label="บัตรประจำตัวข้าราชการ และบัตรประจำตัวประชาชนของผู้มีอำนาจลงนาม"
        required
      >
        
      </BaseForm>

      <BaseForm
        label="หนังสือมอบอำนาจ และบัตรประชาชนของผู้รับมอบอำนาจ (ถ้ามี)"
        required
      >
        
      </BaseForm>
    </>
  );
};
