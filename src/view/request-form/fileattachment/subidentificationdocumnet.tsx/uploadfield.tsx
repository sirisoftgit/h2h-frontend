import BaseForm from "../../../../component/ui/baseform.component";
import { Button } from "../../../../component/ui/button.component";
import { COLORS } from "../../../../const/color.const";

import UploadField from "../../../../component/ui/uploadfield.component";
import { useRef } from "react";

export const SubUploadField: React.FC = () => {
  const draggerRef = useRef<any>(null);

  return (
    <div className="mt-3">
      <BaseForm>
        <div className="w-[116px] h-[38px]">
          <Button
            text="เลือก"
            bgColor={`${COLORS.GREEN[600]}`}
            iconSrc="/icons/choose-green.svg"
            outline
            onClick={() => draggerRef.current?.open()}
          />
        </div>

        <div className="mt-2 h-[200px]">
          <UploadField ref={draggerRef} />
        </div>
      </BaseForm>
    </div>
  );
};
