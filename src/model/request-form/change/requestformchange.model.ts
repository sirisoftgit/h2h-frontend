export interface IRequestFormChangeDetail {
    a: string
    b: string
    c: string
    d: string
    e: string
}

export interface IChangeRegistrationOption {
    changeRegistrationOptionId: number
    optionParentId: unknown
    optionName: string
    subChangeRegistrationOptions: IChangeRegistrationOption[]
}