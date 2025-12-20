import BaseForm from "./baseform.component";
import { Button } from "./button.component";
import { COLORS } from "../../const/color.const";

import UploadField from "./filesdragger.component";
import { forwardRef, useImperativeHandle, useRef } from "react";
import { IFileInfo } from "../../model/file.model";

interface UploadSessionProps {
  initialFiles: IFileInfo[];
  disabled?:boolean
  required?:boolean
  onNewfile?: ()=>void
  ignore?:boolean
  hideUploadArea?:boolean
}

export interface IUploadSessionRef {
  getOldFiles: () => IFileInfo[];
  getNewFiles: () => IFileInfo[];
  getIsRequired: () => boolean;
  getIsIgnore: () => boolean;
}

export const UploadSession = forwardRef<IUploadSessionRef, UploadSessionProps>(
  (props, ref) => {
    const draggerRef = useRef<any>(null);

    useImperativeHandle(ref, () => ({
      getOldFiles: () => {
        return (draggerRef.current?.getOldFiles() as IFileInfo[]) ?? []
      },
      getNewFiles: () => {
        return (draggerRef.current?.getNewFiles() as IFileInfo[]) ?? []
      },
      getIsRequired: ()=>{
        return (props.required? props.required : false)
      },
      getIsIgnore: ()=>{
        return (props.ignore? props.ignore : false)
      }
    }));

    return (
      <div className="mt-3">
        <BaseForm>
          {props.hideUploadArea !== true && props.disabled !== true &&<div className="w-[116px] h-[38px]">
            <Button
              text="เลือก"
              bgColor={`${COLORS.GREEN[600]}`}
              iconSrc="/icons/choose-green.svg"
              outline
              onClick={() => draggerRef.current?.open()}
            />
          </div>}

          <div className="mt-2">
            <UploadField ref={draggerRef} initialFiles={props.initialFiles} disabled={props.disabled} hideUploadArea={props.hideUploadArea}
            onNewfile={props.onNewfile}/>
          </div>
        </BaseForm>
      </div>
    );
  })
