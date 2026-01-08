import { useEffect, useRef, useState } from "react";
import { Button } from "../../../component/ui/button.component";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import BaseForm from "../../../component/ui/baseform.component";
import { IUploadSessionRef, UploadSession } from "../../../component/ui/uploadsession.component";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useToast } from "../../../component/ui/toastnotify.component";
import { useLoading } from "../../../component/ui/loading.component";
import RequestFormFileAttachmentService from "../../../service/requestform-fileattachment.service";
import { IFileAttachmentCancelReason, IFileAttachmentTemplate, IFileAttachmentTemplateItem } from "../../../model/request-form/fileattachment.model";
import SingleRadio from "../../../component/ui/radiobutton.component";
import { api } from "../../../service/http.service";
import { useDialog } from "../../../component/ui/dialog.component";
import { COLORS } from "../../../const/color.const";

type Params = {
  id?: string;
};

const FileAttachment: React.FC = () => {
  const { id } = useParams<Params>();
  const [currentMode, setCurrentMode] = useState<"edit" | "view">("view")

  const [template, setTemplate] = useState<IFileAttachmentTemplate[]>([])
  const [cancelReason, setCancelReason] = useState<IFileAttachmentCancelReason[]>([])
  const [selectCancelReason, setSelectCancelReason] = useState<number | undefined>(1)
  const [documentType, setDocumentType] = useState<string>()
  const [errorTemplateName, setErrorTemplateName] = useState<string[]>([])
  const [status, setStatus] = useState<number>(); //doc status id 
  const enebleEdit = [3, 5, 10]

  const navigate = useNavigate();
  const { success, error } = useToast();
  const { showLoading, hideLoading } = useLoading();
  const { openConfirmDialog } = useDialog();

  const [submited, setSubmited] = useState<boolean>(false);

  const uploadRefs = useRef<Record<string, IUploadSessionRef | null>>({});

  const location = useLocation();
  const [urlByRole, setUrlByRole] = useState("request-form")

  useEffect(() => {
    const currentPath = location.pathname;
    if (currentPath.includes("maker-checker-task")) {
      setUrlByRole("maker-checker-task")
    }
    else {
      setUrlByRole("request-form")
    }
    const fetchData = () => {
      showLoading();

      RequestFormFileAttachmentService.getFileAttachmentTemplate(id ?? "").then(res => {
        const convertLink = [...res.attachmentGroups]

        const recursiveGroup = (group: IFileAttachmentTemplate[], groupIndex: number, templateIndex: number, fileIndex: number) => {
          showLoading()
          if (groupIndex < group.length) {
            if (group[groupIndex].templates.length > 0) {
              if (templateIndex < group[groupIndex].templates.length) {
                if (group[groupIndex].templates[templateIndex].attachmentItems.length > 0) {
                  if (fileIndex < group[groupIndex].templates[templateIndex].attachmentItems.length) {
                    if (group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].isDelete === true) {
                      recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                      return
                    }
                    recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                    // api.downloadFile("/" + group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link,group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link).then(newlink => {
                    //   group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link = newlink
                    //   recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                    // }).catch(error => {
                    //   console.error(error)
                    //   recursiveGroup(group, groupIndex, templateIndex, fileIndex + 1)
                    // })
                  }
                  else {
                    recursiveGroup(group, groupIndex, templateIndex + 1, 0)
                  }
                }
                else {
                  recursiveGroup(group, groupIndex, templateIndex + 1, 0)
                }
              }
              else {
                recursiveGroup(group, groupIndex + 1, 0, 0)
              }
            }
            else {
              recursiveGroup(group, groupIndex + 1, 0, 0)
            }
          }
          else {
            setTemplate(convertLink)
          }
          hideLoading()
        }
        recursiveGroup(res.attachmentGroups, 0, 0, 0)
        setSelectCancelReason(res.cancelReasonId ?? 1)
        setCancelReason(res.cancelReasons)
        setStatus(res.statusId)
        setDocumentType(res.requestType)
        if (!enebleEdit.includes(res.statusId)) {
          setCurrentMode("view")
        }
        else {
          setCurrentMode("edit")
        }
        hideLoading()
      }).catch(err => {
        error({ title: err.error })
        hideLoading()
      })
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleSave = (mode: "draft" | "save") => {
    openConfirmDialog({
      title: mode === "save" ? "ยืนยันการบันทึกแนบไฟล์สัญญาหลักประกัน" : "ยืนยันการบันทึกร่างแนบไฟล์สัญญาหลักประกัน",
      message: mode === "save" ? "ยืนยันการบันทึกแนบไฟล์สัญญาหลักประกันใช่หรือไม่ ?" : "ยืนยันการบันทึกร่างแนบไฟล์สัญญาหลักประกันใช่หรือไม่ ?",
      onClose: () => { },
      onConfirm: () => {
        //validate
        if (mode === "save") {
          setSubmited(true)
          const errorTemplates: string[] = []
          Object.entries(uploadRefs.current).forEach(([templateNameEn, ref]) => {
            const newFileListCount = ref?.getNewFiles().length
            const oldFileListCount = ref?.getOldFiles().filter(oldfile => (oldfile.isDelete === false)).length
            const totalCount = (newFileListCount ?? 0) + (oldFileListCount ?? 0)
            if ((totalCount === 0) && (ref?.getIsRequired() && (!(ref?.getIsIgnore())))) {
              errorTemplates.push(templateNameEn)
            }
          })
          if (errorTemplates.length > 0) {
            console.error(errorTemplates)
            setErrorTemplateName([...errorTemplates])
            return
          }
          else {
            setErrorTemplateName([])
          }
        }
        const body = new FormData();
        const deleteFileIds: number[] = []

        Object.entries(uploadRefs.current).forEach(([templateNameEn, ref]) => {
          const newFileList = ref?.getNewFiles()
          if (newFileList) {
            newFileList.forEach((fileInfo) => {
              if (fileInfo.file) {
                body.append(
                  `${templateNameEn}`,
                  fileInfo.file
                );
              }
            });
          }

          const oldFileList = ref?.getOldFiles()
          if (oldFileList) {
            oldFileList.forEach((fileInfo) => {
              if (fileInfo.isDelete === true) {
                deleteFileIds.push(fileInfo.fileId as number)
              }
            });
          }
        })

        if (deleteFileIds.length > 0) {
          body.append("DeleteFiles", "[" + deleteFileIds.toString() + "]");
        }

        if (true) {
          body.append("CancelReason", selectCancelReason ? selectCancelReason.toString() : "");
        }

        showLoading()
        RequestFormFileAttachmentService.uploadFileAttachment(id ?? "", body, documentType ?? "", mode === "save",).then(res => {
          success({ title: "บันทึกสำเร็จ" })
          hideLoading()
          navigate(
            "/" +
            urlByRole +
            "/insuranceregistration" +
            (documentType !== "new" ? "-" + documentType : "") +
            "/" +
            id
          );
          // setTimeout(() => {
          //   window.location.reload();
          // }, 500);
        }).catch(err => {
          error({ title: err.error })
          hideLoading()
        })
      }
    })
  };

  return (
    <div>
      <Layout header="แนบไฟล์สัญญาหลักประกัน">
        <>
          <div className="grid grid-cols-1 gap-[1rem]">
            {template.map((templateGroup, index) => {
              return <div key={index}>
                <div className="space-y-[1.5rem]">
                  <Panel header={templateGroup.attachmentGroupName}>
                    {
                      (index === (template.length - 1)) && cancelReason.length > 0 && <BaseForm key={index}
                        label={"กรณีลูกค้ามีเหตุผิดปกติ"}
                        required={true}
                      ><div className="flex gap-[2rem] mt-[0.5rem]">
                          {
                            cancelReason.map((reason, index) => {
                              return <SingleRadio key={index}
                                selectedValue={selectCancelReason ?? undefined} value={reason.cancelReasonId} label={reason.cancelReasonTh}
                                onChange={() => {
                                  setSelectCancelReason(reason.cancelReasonId);
                                }}
                                disabled={currentMode === "view"}
                              ></SingleRadio>
                            })
                          }
                        </div></BaseForm>
                    }
                    {templateGroup.templates.map((template, index) => {
                      return <div key={index} className={`${((template.cancelType?.length !== 0) && !template.cancelType?.includes(selectCancelReason ?? 0)) ? "hidden" : ""}`}><BaseForm
                        label={template.templateNameTh}
                        required={template.isRequired}
                      >
                        <UploadSession ref={(el) => { uploadRefs.current[template.templateNameEn] = el; }}
                          initialFiles={template.attachmentItems} disabled={currentMode === "view"}
                          required={template.isRequired} ignore={((template.cancelType?.length !== 0) && !template.cancelType?.includes(selectCancelReason ?? 0)) ? true : false}
                          onNewfile={() => {
                            const targetIndex = errorTemplateName.findIndex((name) => name === template.templateNameEn)
                            if (targetIndex !== -1) {
                              setErrorTemplateName(prev =>
                                prev.filter(name => name !== template.templateNameEn)
                              );
                            }
                          }} />
                        {((template.isRequired && (errorTemplateName.includes(template.templateNameEn) ? true : false) && submited)) && (
                          <div
                            className="mt-[5px] text-[14px] font-normal"
                            style={{ color: "#dc2626" }}
                          >
                            กรุณาแนบไฟล์
                          </div>
                        )}
                      </BaseForm></div>
                    })}
                  </Panel>
                </div>
              </div>
            })}
          </div>

          <div className="space-y-8">
            <div className="grid mt-6 space-x-4">
              <div className="ml-auto flex space-x-4">
                <div className=" w-[85px] h-[40px]">
                  <Link to={"/" + urlByRole + "/insuranceregistration" + (documentType !== "new" ? "-" + documentType : "") + "/" + id}>
                    <Button
                      text="ย้อนกลับ"
                      bgColor={`#6C757E`}
                      textColor="white"
                      className="text-[16px] font-bold"
                    />
                  </Link>
                </div>
                <div className=" w-[93px] h-[40px]">
                  <Button
                    text="บันทึกร่าง"
                    bgColor={currentMode === "view" ? COLORS.BLACK[400] : "#FFE0B2"}
                    textColor={currentMode === "view" ? "#ffffff" : "#EF6C00"}
                    className="text-[16px] font-bold"
                    onClick={() => { handleSave("draft") }}
                    disabled={currentMode === "view"}
                  />
                </div>
                <div className=" w-[100px] h-[40px]">
                  <Button
                    text="ส่งใบงาน"
                    className="text-[16px] font-bold"
                    onClick={() => { handleSave("save") }}
                    bgColor={currentMode === "view" ? COLORS.BLACK[400] : undefined}
                    disabled={currentMode === "view"}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      </Layout>
    </div>
  );
};

export default FileAttachment;
