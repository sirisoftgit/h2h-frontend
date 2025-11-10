import { InputText, MyDataTable } from "../../component/ui";
import BaseForm from "../../component/ui/BaseForm";
import SearchPanel from "../../component/ui/searchPanel.component";

const RoleForm: React.FC = () => {
  return (
    <div className="p-6">
      <h2 className="text-left">เพิ่มบทบาท</h2>
      <div className="flex">
        <SearchPanel width="max-w-lg">
          <InputText />
          <InputText />
          <InputText />
        </SearchPanel>
      </div>

      <BaseForm name="s"/>
    </div>
  );
};

export default RoleForm;
