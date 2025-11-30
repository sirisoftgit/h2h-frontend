import { useRef, useState } from "react";
import { IPopupRef } from "../../../component/ui/popupdialog.component";

interface IFormData {
  
}

export const SubDistrictMaster: React.FC = () => {
    const popupRef = useRef<IPopupRef>(null);
    
    const [formData, setFormData] = useState<IFormData>({});
    const [mode, setMode] = useState<"add" | "edit">("add");
    return(<>
    </>)
}