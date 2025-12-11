import { forwardRef, useRef, useState, useImperativeHandle } from "react";
import { message } from "antd";

interface PdfDraggerProps {
  onFileChange?: (file: File | null) => void;
}

const PdfDragger = forwardRef((props: PdfDraggerProps, ref) => {
  const { onFileChange } = props;
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  const MAX_MB = 20;

  const validateFile = (file: File) => {
    if (file.type !== "application/pdf") {
      return "แนบไฟล์ได้เฉพาะไฟล์สกุล PDF และมีขนาดไม่เกิน 20 MB";
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      return `ไฟล์ต้องมีขนาดไม่เกิน ${MAX_MB} MB`;
    }
    return "";
  };

  const handleFile = (file: File) => {
    const err = validateFile(file);
    if (err) {
      message.error(err);
      setError(err);
      onFileChange?.(null);
      setFileName("");
      return;
    }

    setError("");
    setFileName(file.name);
    message.success("เลือกไฟล์สำเร็จ");
    onFileChange?.(file);
  };

  const openFileDialog = () => {
    inputRef.current?.click();
  };


  useImperativeHandle(ref, () => ({
    open: () => openFileDialog()
  }));

  return (
    <div>
      <div
        onClick={openFileDialog}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const f = e.dataTransfer.files?.[0];
          if (f) handleFile(f);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        className={`flex flex-col justify-center items-center h-[200px] rounded-md cursor-pointer transition 
          ${isDragging ? "bg-gray-100 border-blue-500" : "bg-white border-gray-300"} 
          border`}
      >
        <img src="icons/upload.svg" />

        <p className="text-gray-400 mt-6">Drag and drop files here</p>

        {error && <p className="text-red-500 text-sm mt-2 mb-8">* {error}</p>}

        {fileName && (
          <p className="text-green-600 mt-2 text-sm">📄 {fileName}</p>
        )}
      </div>

      <input
        type="file"
        accept="application/pdf"
        ref={inputRef}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
        }}
        className="hidden"
      />
    </div>
  );
});

export default PdfDragger;
