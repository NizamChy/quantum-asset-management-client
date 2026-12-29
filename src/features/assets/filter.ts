import type { Asset } from "./types";

export interface AssetFilter {
  search: string;
  type: string;
  inStock: boolean;
}

export const filterAssets = (assets: Asset[], { search, type, inStock }: AssetFilter) => {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  return assets.filter(
    (asset) =>
      words.every((word) => asset.name.toLowerCase().includes(word)) &&
      (!type || asset.type === type) &&
      (!inStock || asset.available > 0),
  );
};
