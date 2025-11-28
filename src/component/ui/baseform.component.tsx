export interface IBaseForm {
  label?: string;
  children?: React.ReactNode;
}

const BaseForm: React.FC<IBaseForm> = ({ label = "", children }) => {
  return (
    <div className=" sm:w-full sm:p-2">
      <div className="text-start">
        <label>{label}</label>
      </div>
      <div className={`${!label ? "" : ""}`}>{children}</div>

    </div>
  );
};
export default BaseForm;
