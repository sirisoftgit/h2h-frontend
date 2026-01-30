export interface IBaseForm {
  label?: string;
  required?: boolean;
  children?: React.ReactNode;
  className?: string;
}

const BaseForm: React.FC<IBaseForm> = ({ label = "", required = false, children, className = undefined }) => {
  return (
    <div className="w-full py-2">
      <div className="text-start">
        <label className={className}>
          {label}
          {required ? <span className="text-red-500 pl-1">*</span> : <></>}
        </label>
      </div>
      {/* <div className={`${!label ? "" : ""}`}>{children}</div> */}
      <div>{children}</div>
    </div>
  );
};
export default BaseForm;
