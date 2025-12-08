import { useEffect, useRef, useState } from "react";
import TooltipCustom from "./tooltipcustom.component";
import { usePanelVisibility } from "./panel.component";

export interface ITruncatedText {
    text?: string;
    width?: number|string;
    truncate?: boolean;
}

const TruncatedTextWithTooltip: React.FC<ITruncatedText> = ({ text = "", width = undefined ,truncate = false}) => {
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
            <p ref={textRef} className={truncate?"truncate px-3":" px-3"} style={{ maxWidth: width }}>{text}</p>
        </TooltipCustom>
    );
}

export default TruncatedTextWithTooltip;