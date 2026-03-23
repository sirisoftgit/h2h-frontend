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
import { IFileAttachmentCancelReason, IFileAttachmentPersonReason, IFileAttachmentTemplate, IFileAttachmentTemplateItem } from "../../../model/request-form/fileattachment.model";
import SingleRadio from "../../../component/ui/radiobutton.component";
import { api } from "../../../service/http.service";
import { useDialog } from "../../../component/ui/dialog.component";
import { COLORS } from "../../../const/color.const";
import RequestFormService from "../../../service/requestform.service";
import { ICreditProps, IDbd, IinsuranceProps, IPersonInfo, IPersonType, IRegistrationGetEditResponse, IRegistrationPayload } from "../../../model/request-form/insuranceregistration/insuranceregistration";
import { IAssetItem } from "../../../model/request-form/insuranceregistration/assetitem.model";

type Params = {
  id?: string;
};


const FileAttachment: React.FC = () => {
  const { id } = useParams<Params>();
  const [currentMode, setCurrentMode] = useState<"edit" | "view">("view")

  const [template, setTemplate] = useState<IFileAttachmentTemplate[]>([])
  const [cancelReason, setCancelReason] = useState<IFileAttachmentCancelReason[]>([])
  const [personTypes, setPersonTypes] = useState<IFileAttachmentPersonReason[]>([])
  const [selectCancelReason, setSelectCancelReason] = useState<number | undefined>(1)
  const [selectPersonReason, setSelectPersonReason] = useState<number | undefined>(1)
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

  const [approvalData, setApprovalData] =
    useState<IRegistrationGetEditResponse>({}); //รายละเอียดสัญญาหลักประกันทางธุรกิจ
  const [guarantorData, setGuarantorData] = useState<IPersonInfo[]>([]); //ข้อมูลผู้ให้หลักประกัน
  const [debtorData, setDebtorData] = useState<IPersonInfo>({}); //ข้อมูลลูกหนี้
  const [creditData, setCreditData] = useState<ICreditProps>({}); //ข้อมูลสัญญาเงินกู้
  const [rejectReason, setRejectReason] = useState<string>(""); //ข้อมูลสัญญาเงินกู้
  const [policyData, setPolicyData] = useState<IAssetItem>({});
  const [dbd, setDbd] = useState<IDbd>({}); //ผลการตอบกลับจาก DBD
  // รายละเอียดหลักประกัน
  const [amountData, setAmountData] = useState({}); //จํานวนเงินที่ใช้เป็นหลักประกันทุกทรัพย์
  const [insuranceData, setInsuranceData] = useState<IinsuranceProps>({}); //ผู้ลงนาม

  const [oldStatus, setOldStatus] = useState<number>(); //doc status id 
  const [isEdit, setIsEdit] = useState<boolean>(); //doc status id 
  const [assetId, setAssetId] = useState<number[]>([]);
  const [cbsLoanProductSubTypeId, setCbsLoanProductSubTypeId] = useState<number>();
  const [cbsLoanProductTypeId, setCbsLoanProductTypeId] = useState<number>();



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
        setSelectPersonReason(res.personReasonId ?? 1)
        setCancelReason(res.cancelReasons)
        setStatus(res.statusId)
        setDocumentType(res.requestType)
        setPersonTypes(res.personTypes)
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

  useEffect(() => {
    const currentPath = location.pathname;

    RequestFormService.getRegistrationById(Number(id))
      .then((res) => {
        setStatus(res.statusId)
        setOldStatus(res.oldStatus)
        setIsEdit(res.isEdit && currentPath.includes("loan-officer") == false)
        setRejectReason(res.rejectReason || '')
        setApprovalData(res);
        setCreditData(res);
        setDbd(res);
        setDebtorData(res.debtorInfo || {});
        setGuarantorData(
          res.collacteralOwnerInfos ||
          []
        );
        setInsuranceData({
          assignedRM1: res.assignedRM1,
          assignedRm2: res.assignedRm2,
          witness1: res.witness1,
          witness_1: res.witness_1,
          assignedRM2: res.assignedRM2
        });
        setPolicyData(res.assetItem || {});
        setCbsLoanProductSubTypeId(res.cbsLoanProductSubTypeId)
        setCbsLoanProductTypeId(res.cbsLoanProductTypeId)
        setAssetId(res.assetItem?.assetTypeId || [])

        if ((res.statusId ?? 0) >= 2) {
          if ((res.statusId ?? 0) >= 3) {
            RequestFormFileAttachmentService.getFileAttachmentTemplate(id ?? "").then(res => {
              const convertLink = [...res.attachmentGroups]
              const errorTemplates: string[] = []
              const recursiveGroup = (group: IFileAttachmentTemplate[], groupIndex: number, templateIndex: number, fileIndex: number) => {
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
                          // api.downloadFile("/" + group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].link,group[groupIndex].templates[templateIndex].attachmentItems[fileIndex].name).then(newlink => {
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
                        if (group[groupIndex].templates[templateIndex].isRequired) {
                          errorTemplates.push(group[groupIndex].templates[templateIndex].templateNameEn)
                        }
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
                  if (errorTemplates.length) {
                    setErrorTemplateName([...errorTemplates])
                  }
                }
              }
              recursiveGroup(res.attachmentGroups, 0, 0, 0)
              setSelectCancelReason(res.cancelReasonId ?? 1)
              setSelectPersonReason(res.personReasonId ?? 1)
              setCancelReason(res.cancelReasons)
              setPersonTypes(res.personTypes)
              setStatus(res.statusId)
              setDocumentType(res.requestType)
            }).catch(err => {
              error({ title: err.error })
            })
          }
        }
      })
      .catch((err) => {
        error({ title: err.error });
      });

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

          console.log("mode", mode)

          if (mode === "draft") {
            navigate("/" + urlByRole + "/insuranceregistration" + (documentType !== "new" ? "-" + documentType : "") + "/" + id)
          } else {
            navigate(
              "/" + urlByRole + ""
            );
          }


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
  // const backToMainPath =
  //   "/" +
  //   urlByRole +
  //   "/insuranceregistration" +
  //   (documentType !== "new" ? "-" + documentType : "") +
  //   "/" +
  //   id;

  // const handleCancel = () => {
  //   openConfirmDialog({
  //     title: "ยืนยันการยกเลิกบันทึกใบงานสัญญาหลักประกัน",
  //     message: "ยืนยันการยกเลิกบันทึกใบงานสัญญาหลักประกันใช่หรือไม่ ?",

  //     onConfirm: () => {
  //       showLoading();

  //       const payload: IRegistrationPayload = {
  //         request: {
  //           requestForm: {
  //             requestFormId:
  //               (approvalData as IRegistrationGetEditResponse)?.requestFormId ?? 0,
  //             branchId:
  //               (approvalData as IRegistrationGetEditResponse)?.branchId ?? 0,
  //             createDate: approvalData?.dateOfIssue ?? "",
  //             loanContractDate:
  //               (creditData as ICreditProps)?.loanContractDate ?? "",
  //             loanContractNumber:
  //               (approvalData as IRegistrationGetEditResponse)?.loanContractNumber ?? "",
  //             loanContractDocumentName:
  //               (creditData as ICreditProps)?.loanContractDocumentName ?? "",
  //             guaranteeOfficer:
  //               (creditData as ICreditProps)?.guaranteeOfficer ?? "",
  //             assetItem: policyData,
  //             createAt:
  //               (approvalData as IRegistrationGetEditResponse)?.createAt ?? "",
  //             dateOfIssue:
  //               (approvalData as IRegistrationGetEditResponse)?.dateOfIssue ?? "",
  //             debtorInfo: debtorData,
  //             collacteralOwnerInfos: guarantorData || [],
  //             assignedRm2:
  //               (insuranceData as IinsuranceProps)?.assignedRm2,
  //             witness1:
  //               (insuranceData as IinsuranceProps)?.witness1,
  //           },
  //         },
  //       };

  //       RequestFormService.putRegistrationMode("cancel", payload)
  //         .then(() => {
  //           success({ title: "ยกเลิกบันทึกร่างข้อมูลสำเร็จ" });
  //           hideLoading();
  //           navigate(backToMainPath);
  //           setTimeout(() => window.location.reload(), 500);
  //         })
  //         .catch((err) => {
  //           const errorMessage =
  //             err?.response?.data?.message ??
  //             err?.message ??
  //             "เกิดข้อผิดพลาดจากระบบ";

  //           error({ message: errorMessage });
  //           hideLoading();
  //         });
  //     },

  //     onClose: () => { },
  //   });
  // };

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
                    {
                      (index === 0) && personTypes.length > 0 && <div className="flex gap-[2rem] mt-[0.5rem]">
                        {
                          personTypes.map((reason, index) => {
                            return <SingleRadio key={index}
                              selectedValue={selectPersonReason ?? undefined} value={reason.personTypeId} label={reason.personTypeTh}
                              onChange={() => {
                                setSelectPersonReason(reason.personTypeId);
                              }}
                              disabled={currentMode === "view"}
                            ></SingleRadio>
                          })
                        }
                      </div>
                    }
                    {templateGroup.templates.map((template, tIndex) => {
                      const cancelHidden =
                        (template.cancelType?.length ?? 0) !== 0 &&
                        !template.cancelType?.includes(selectCancelReason ?? 0)

                      const personHidden =
                        (template.personType?.length ?? 0) !== 0 &&
                        !template.personType?.includes(selectPersonReason ?? 0)

                      const hidden = cancelHidden || personHidden

                      return (
                        <div key={tIndex} className={hidden ? "hidden" : ""}>
                          <BaseForm label={template.templateNameTh} required={template.isRequired}>
                            <UploadSession
                              ref={(el) => { uploadRefs.current[template.templateNameEn] = el; }}
                              initialFiles={template.attachmentItems}
                              disabled={currentMode === "view"}
                              required={template.isRequired}
                              ignore={hidden} // ถ้าซ่อนอยู่ ให้ไม่บังคับ required
                              onNewfile={() => {
                                const targetIndex = errorTemplateName.findIndex((name) => name === template.templateNameEn)
                                if (targetIndex !== -1) {
                                  setErrorTemplateName(prev => prev.filter(name => name !== template.templateNameEn))
                                }
                              }}
                            />

                            {template.isRequired && errorTemplateName.includes(template.templateNameEn) && submited && !hidden && (
                              <div className="mt-[5px] text-[14px] font-normal" style={{ color: "#dc2626" }}>
                                กรุณาแนบไฟล์
                              </div>
                            )}
                          </BaseForm>
                        </div>
                      )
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
                {/* <div className="w-[100px] h-[40px]">
                  <Button
                    text="ยกเลิกใบงาน"
                    bgColor="#FFA4A7"
                    textColor="#CF171D"
                    onClick={handleCancel}
                  />
                </div> */}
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
