import { useState, ReactNode, forwardRef, useImperativeHandle, useRef } from "react";
import { COLORS } from "../../const/color.const";

interface IPopupProps {
  header?: ReactNode;
  children?: ReactNode;
  onClose?: () => void;
  confirmClose?:()=>void;
  width?:string
}

export interface IPopupRef {
  openPopup: () => void;
  closePopup: () => void;
  forceClosePopup: () => void;
}

const PopupDialog = forwardRef<IPopupRef, IPopupProps>(
  ({ header = "HEAD", children, onClose,confirmClose ,width = undefined}, ref) => {
    const [open, setOpen] = useState(false);
    const overlayRef = useRef<HTMLDivElement | null>(null);

    const handleOpen = () => {
      document.body.style.overflow = "hidden";
      setOpen(true)
    };
    const handleClose = () => {
      document.body.style.overflow = "";
      if(confirmClose){
        confirmClose()
        return;
      }
      setOpen(false);
      if (onClose) onClose();
    };

    const handleForceClose = () => {
      document.body.style.overflow = "";
      setOpen(false);
    };

    // expose function ให้ parent เรียก
    useImperativeHandle(ref, () => ({
      // ตอน parent เรียกใช้ ให้ใช้ current
      openPopup: handleOpen,
      closePopup: handleClose,
      forceClosePopup: handleForceClose,
    }));

    if (!open) return null;

    return (
      <div ref={overlayRef} className="fixed inset-0 flex items-start justify-center bg-black/40 z-[2001]">
        <div className={`bg-white rounded-xl ${width? width:"w-[1041px]"} max-w-[90vw] mt-8`}>
          {/* Header */}
          <div style={{ backgroundColor: COLORS.BLACK[100] }}
            className="p-2 flex justify-between items-center rounded-t-lg">
            <h2 className="py-2 px-2 text-[16px]">{header}</h2>
            <button
              className="text-gray-600 font-bold mr-3"
              onClick={handleClose}
            >
              ✕
            </button>
          </div>

          {/* Content */}
          <div className="pt-4 max-h-[80vh] overflow-auto">{children}</div>
        </div>
      </div>

    );
  }
);

export default PopupDialog;
