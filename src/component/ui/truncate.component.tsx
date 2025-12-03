import { useEffect, useRef, useState } from "react";
import TooltipCustom from "./tooltipcustom.component";
import { usePanelVisibility } from "./panel.component";

export interface ITruncatedText {
    text?: string;
    width?: number;
    truncate?: boolean;
}

const TruncatedTextWithTooltip: React.FC<ITruncatedText> = ({ text = "", width = 130 ,truncate = false}) => {
    const isVisible = usePanelVisibility();

    const textRef = useRef<HTMLParagraphElement>(null);
    const [isTruncated, setIsTruncated] = useState(false);

    useEffect(() => {
        if (isVisible === false) return;
        const element = textRef.current;
        if (element) {
            const truncated = element.scrollWidth > element.clientWidth;
            setIsTruncated(truncated);
        }
    }, [text, width, isVisible])

    return (
        <TooltipCustom title={text} active={truncate === false ? false : isTruncated}>
            <p ref={textRef} className={truncate?"truncate":""} style={{ maxWidth: truncate?width:undefined }}>{text}</p>
        </TooltipCustom>
    );
}

export default TruncatedTextWithTooltip;