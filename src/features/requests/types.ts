export type RequestStatus = "pending" | "approved" | "rejected" | "returned";

export interface AssetRequest {
  _id: string;
  email: string;
  name: string;
  assetId: string;
  assetName: string;
  assetImage: string;
  assetType: string;
  status: RequestStatus;
  requestedAt: string;
  decidedAt?: string;
  returnedAt?: string;
}
