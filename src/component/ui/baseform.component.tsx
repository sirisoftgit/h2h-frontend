export interface IBaseForm {
  label?: string;
  required?: boolean;
  children?: React.ReactNode;
}

const BaseForm: React.FC<IBaseForm> = ({ label = "", required = false, children }) => {
  return (
    <div className=" sm:w-full sm:p-2">
      <div className="text-start">
        <label>
          {label}
          {required?<span className="text-red-500 pl-1">*</span>:<></>}
        </label>
      </div>
      <div className={`${!label ? "" : ""}`}>{children}</div>

    </div>
  );
};
export default BaseForm;
