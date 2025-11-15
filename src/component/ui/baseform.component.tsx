export interface IBaseForm {
  label?: string;
  children?: React.ReactNode;
}

const BaseForm: React.FC<IBaseForm> = ({ label = "", children }) => {
  return (
    <div className="flex-1">
      <div className="text-start">
        <label>{label}</label>
      </div>
      <div className={`${!label ? "mt-6" : ""}`}>
      {children}
      </div>
    </div>
  );
};
export default BaseForm;
