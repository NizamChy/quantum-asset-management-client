export const ASSET_TYPES = ["Returnable", "Non-returnable"] as const;
export type AssetType = (typeof ASSET_TYPES)[number];

export interface Asset {
  _id: string;
  name: string;
  image: string;
  quantity: number;
  available: number;
  type: AssetType;
  date: string;
}
