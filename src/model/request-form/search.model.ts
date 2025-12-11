export interface IRequestFormSearchResult {
    assetType: string,
    assetItems: IAssetItemForCreate[]
}

export interface IAssetItemForCreate {
    assetType: string,
    collateralNumber: string,
    collateralValue: string
}