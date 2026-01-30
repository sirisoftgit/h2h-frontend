import { forwardRef, useRef, useState, useImperativeHandle, ReactNode, useEffect } from "react";
import { useDialog } from "./dialog.component";
import { IFileInfo } from "../../model/file.model";
import TooltipCustom from "./tooltipcustom.component";
import { Link } from "react-router-dom";
import { Button } from "./button.component";
import { api, BASE_URL } from "../../service/http.service";
import TruncatedTextWithTooltip from "./truncate.component";

interface FilesDraggerProps {
  initialFiles: IFileInfo[];
  disabled?: boolean
  onNewfile?: () => void
  hideUploadArea?: boolean
}

const FilesDragger = forwardRef((props: FilesDraggerProps, ref) => {
  const { openErrorDialog, openConfirmDialog } = useDialog();

  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [oldFiles, setOldFiles] = useState<IFileInfo[]>([]);
  const [newFiles, setNewFiles] = useState<IFileInfo[]>([]);

  const MAX_MB = 20;

  useEffect(() => {
    if (props.initialFiles.length > 0) {
      setOldFiles(props.initialFiles)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const validateFile = (file: File) => {
    if (file.type !== "application/pdf") {
      return "ไม่ใช่ไฟล์นามสกุล PDF";
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      return `ต้องมีขนาดไม่เกิน ${MAX_MB} MB`;
    }
    return undefined
  };

  const handleFile = (files: FileList) => {
    if (props.disabled === true) { return }
    const errorList: { fileName: string, index: number, errorMessage: string }[] = []
    const newFilesInput: IFileInfo[] = []
    for (let index = 0; index < files.length; index++) {
      //หาไฟล์ที่ Index
      const file = files.item(index)
      //มี file?
      if (file) {
        const errorValidate = validateFile(file)
        if (errorValidate) {
          //ไฟล์ไม่ถูกต้องบันทึก Error
          errorList.push({ fileName: file.name, index: index, errorMessage: errorValidate })
          continue;
        }

        //ไฟล์ถูกต้องให้ทำต่อ
        const fileBuffer: File = new File([file], file.name, { type: file.type });

        const blobUrl = URL.createObjectURL(fileBuffer);
        const fileBufferURL = `${blobUrl}#${encodeURIComponent(fileBuffer.name)}`;

        console.log("blobUrl:", blobUrl);
        console.log("fileBufferURL:", fileBufferURL);

        newFilesInput.push({
          name: fileBuffer.name,
          link: fileBufferURL,
          file: fileBuffer,
          isDelete: false,
        });
      } else {//ไม่มีให้บันทึก error
        errorList.push({ fileName: "ไม่พบชื่อไฟล์", index: index, errorMessage: "ไม่พบไฟล์หรือไฟล์ว่างเปล่า" })
      }
    }
    if (newFilesInput.length > 0) {
      setNewFiles([...newFiles, ...newFilesInput])
      props.onNewfile?.()
    }
    if (errorList.length !== 0) {
      let htmlString = "<div>"
      errorList.forEach(error => {
        htmlString += "<p>ไฟล์ที่:" + (error.index + 1) + " " + error.fileName + " " + error.errorMessage + "</p>"
      })
      htmlString += "</div>"

      openErrorDialog({
        title: "อัปโหลดไฟล์ไม่สำเร็จ",
        message: htmlString,
        onClose: () => { },
      })
    }
    if (inputRef.current) inputRef.current.value = "";
  };

  const openFileDialog = () => {
    if (props.disabled === true) { return }
    inputRef.current?.click();
  };

  useImperativeHandle(ref, () => ({
    open: () => openFileDialog(),
    getOldFiles: () => {
      return oldFiles
    },
    getNewFiles: () => {
      return newFiles
    }
  }));

  return (
    <div>
      <div
        className="bg-white border rounded-md border-gray-300">
        {props.hideUploadArea !== true ? <>
          <div
            role="button"
            tabIndex={props.disabled === true ? -1 : 0}
            onClick={openFileDialog}
            onDrop={(e) => {
              if (props.disabled === true) { return }
              e.preventDefault();
              setIsDragging(false);
              const f = e.dataTransfer.files
              if (f) handleFile(f);
            }}
            onKeyDown={(e) => {
              if (props.disabled === true) return;
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault(); // กัน Space scroll
                openFileDialog();
              }
            }}
            onDragOver={(e) => {
              if (props.disabled === true) { return }
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            className={`flex flex-col justify-center items-center h-[200px] rounded-md cursor-pointer transition 
          ${(isDragging && (props.disabled !== true)) ? "bg-gray-100 border-blue-500 border" : "border border-transparent"} `}
          >
            <img src="/icons/upload.svg" />

            <p className="text-gray-400 mt-6">Drag and drop files here.</p>

            {<p className="text-red-500 text-sm mt-2 mb-8">* แนบไฟล์ได้เฉพาะไฟล์สกุล PDF และมีขนาดไม่เกิน 20 MB</p>}

          </div>
          {
            ((newFiles.length > 0) || (oldFiles.length > 0)) && <div className="p-[1rem]">
              <div className="w-full bg-white border rounded-md border-gray-300 overflow-hidden">
                <table>
                  <thead>
                    <tr>
                      <th className="text-left text-[14px] font-bold whitespace-nowrap p-[0.5rem] w-full">ชื่อไฟล์</th>
                      <th className="text-left text-[14px] font-bold whitespace-nowrap p-[0.5rem] min-w-[7rem]">จัดการ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      oldFiles.map((oldfile, index) => {
                        const handleViewFile = async () => {
                          // เปิด tab เปล่าไว้ก่อน จาก click event โดยตรง
                          const tab = window.open("", "_blank");

                          try {
                            const newlink = await api.downloadFile(
                              "/" + oldfile.link,
                              oldfile.name
                            );

                            console.log("newlink", newlink);

                            if (tab) {
                              tab.location.href = newlink;
                            }

                            // ถ้าจะเก็บ link ใน state ให้ update ผ่าน setState
                            // setOldFile(prev => ({ ...prev, link: newlink }));

                            // optional: revoke หลังจากเปิดไปแล้วสักพัก
                            setTimeout(() => URL.revokeObjectURL(newlink), 60_000);

                          } catch (error) {
                            console.error(error);
                            tab?.close();
                          }
                        };
                        return <tr className={`${oldfile.isDelete ? "hidden" : ""}`} key={index}>
                          {/* <td className="text-left text-[14px] whitespace-nowrap p-[0.5rem] border-t border-gray-300">{oldfile.name}</td> */}
                          <td className="p-[0.5rem] border-t border-gray-300">
                            <TruncatedTextWithTooltip
                              truncate
                              text={oldfile.name}
                              width="1220px"
                            />
                          </td>

                          <td className="p-[0.5rem] border-t border-gray-300">
                            <div className="flex gap-[1rem]">
                              <TooltipCustom title="ดูไฟล์">
                                <Button
                                  iconSrc="/icons/view.svg"
                                  outline
                                  bgColor="BLUE.500"
                                  className="!w-[42px] !h-[32px]"
                                  onClick={handleViewFile}
                                />
                              </TooltipCustom>
                              {props.disabled !== true && <TooltipCustom title="ลบไฟล์">
                                <Button
                                  iconSrc="/icons/delete.svg"
                                  outline
                                  bgColor="RED.500"
                                  className="!w-[42px] !h-[32px]"
                                  onClick={() =>
                                    openConfirmDialog({
                                      title: "ยืนยันการลบไฟล์?",
                                      message: "ต้องการลบไฟล์ " + oldfile.name + " ใช่หรือไม่",
                                      onClose: () => { },
                                      onConfirm: () => {
                                        setOldFiles([...oldFiles.map((item, oldFIlesIndex) => {
                                          const deleteItem = { ...item }
                                          if (oldFIlesIndex === index) deleteItem.isDelete = true
                                          return deleteItem
                                        })])
                                      },
                                    })
                                  }
                                />
                              </TooltipCustom>}
                            </div>
                          </td>
                        </tr>
                      })
                    }
                    {
                      newFiles.map((newfile, index) => {
                        return <tr key={index}>
                          {/* <td className="text-left text-[14px] whitespace-nowrap p-[0.5rem] border-t border-gray-300">{newfile.name}</td> */}
                          <td className="p-[0.5rem] border-t border-gray-300">
                            <TruncatedTextWithTooltip
                              truncate
                              text={newfile.name}
                              width="1220px"
                            />
                          </td>

                          <td className="p-[0.5rem] border-t border-gray-300">
                            <div className="flex gap-[1rem]">
                              <TooltipCustom title="ดูไฟล์">
                                <Link to={newfile.link} target="_blank">
                                  <Button
                                    iconSrc="/icons/view.svg"
                                    outline
                                    bgColor="BLUE.500"
                                    className="!w-[42px] !h-[32px]"
                                  />
                                </Link>
                              </TooltipCustom>
                              {props.disabled !== true && <TooltipCustom title="ลบไฟล์">
                                <Button
                                  iconSrc="/icons/delete.svg"
                                  outline
                                  bgColor="RED.500"
                                  className="!w-[42px] !h-[32px]"
                                  onClick={() => {
                                    openConfirmDialog({
                                      title: "ยืนยันการลบไฟล์?",
                                      message: "ต้องการลบไฟล์ " + newfile.name + " ใช่หรือไม่",
                                      onClose: () => { },
                                      onConfirm: () => { setNewFiles([...newFiles.filter((_Item, newFIlesIndex) => (index !== newFIlesIndex))]) },
                                    })
                                  }
                                  }
                                />
                              </TooltipCustom>}
                            </div>
                          </td>
                        </tr>
                      })
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }</> :
          <>
            <div className="w-full bg-white border rounded-md border-gray-300 overflow-hidden">
              <table>
                <thead>
                  <tr>
                    <th className="text-left text-[14px] font-bold whitespace-nowrap p-[0.5rem] w-full">ชื่อไฟล์</th>
                    <th className="text-left text-[14px] font-bold whitespace-nowrap p-[0.5rem] min-w-[7rem]">จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    oldFiles.map((oldfile, index) => {
                      const handleViewFile = async () => {
                        // เปิด tab เปล่าไว้ก่อน จาก click event โดยตรง
                        const tab = window.open("", "_blank");

                        try {
                          const newlink = await api.downloadFile(
                            "/" + oldfile.link,
                            oldfile.name
                          );

                          console.log("newlink", newlink);

                          if (tab) {
                            tab.location.href = newlink;
                          }

                          // ถ้าจะเก็บ link ใน state ให้ update ผ่าน setState
                          // setOldFile(prev => ({ ...prev, link: newlink }));

                          // optional: revoke หลังจากเปิดไปแล้วสักพัก
                          setTimeout(() => URL.revokeObjectURL(newlink), 60_000);

                        } catch (error) {
                          console.error(error);
                          tab?.close();
                        }
                      };
                      return <tr className={`${oldfile.isDelete ? "hidden" : ""}`} key={index}>
                        <td className="text-left text-[14px] whitespace-nowrap p-[0.5rem] border-t border-gray-300">{oldfile.name}</td>
                        <td className="p-[0.5rem] border-t border-gray-300">
                          <div className="flex gap-[1rem]">
                            <TooltipCustom title="ดูไฟล์">
                              <Button
                                iconSrc="/icons/view.svg"
                                outline
                                bgColor="BLUE.500"
                                className="!w-[42px] !h-[32px]"
                                onClick={handleViewFile}
                              />
                            </TooltipCustom>
                            {props.disabled !== true && <TooltipCustom title="ลบไฟล์">
                              <Button
                                iconSrc="/icons/delete.svg"
                                outline
                                bgColor="RED.500"
                                className="!w-[42px] !h-[32px]"
                                onClick={() =>
                                  openConfirmDialog({
                                    title: "ยืนยันการลบไฟล์?",
                                    message: "ต้องการลบไฟล์ " + oldfile.name + " ใช่หรือไม่",
                                    onClose: () => { },
                                    onConfirm: () => {
                                      setOldFiles([...oldFiles.map((item, oldFIlesIndex) => {
                                        const deleteItem = { ...item }
                                        if (oldFIlesIndex === index) deleteItem.isDelete = true
                                        return deleteItem
                                      })])
                                    },
                                  })
                                }
                              />
                            </TooltipCustom>}
                          </div>
                        </td>
                      </tr>
                    })
                  }
                </tbody>
              </table>
            </div>
          </>
        }
      </div>

      <input
        type="file"
        accept="application/pdf"
        ref={inputRef}
        onChange={(e) => {
          const f = e.target.files
          if (f) handleFile(f);
        }}
        className="hidden"
        multiple
        disabled={props.disabled === true ? true : false}
      />
    </div>
  );
});

export default FilesDragger;
