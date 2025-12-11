import BaseForm from "../../component/ui/baseform.component";
import InputText from "../../component/ui/inputtext.component";
import Layout from "../../component/ui/layout.component";

const Cancellation: React.FC = () => {
  return (
    <div>
      <Layout header="สัญญาหลักประกันทางธุรกิจ">
        <BaseForm label="ค้นหาเลขที่สัญญาหลักประกัน">
        <InputText/>
        </BaseForm>
      </Layout>
    </div>
  );
};

export default Cancellation;
