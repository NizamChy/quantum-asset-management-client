import { useSearchParams } from "react-router-dom";
import { Input, Select } from "@/components/ui/field";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { useMyRequests } from "@/features/requests/queries";
import { useMe } from "@/features/users/queries";
import { AssetCard } from "./AssetCard";
import { filterAssets } from "./filter";
import { useAssets } from "./queries";
import { ASSET_TYPES } from "./types";

export default function AssetsPage() {
  const { data, isPending, error, refetch } = useAssets();
  const { data: mine } = useMyRequests();
  const { data: me } = useMe();
  // Kept in the address, so a filtered list survives going back.
  const [params, setParams] = useSearchParams();
  const search = params.get("q") ?? "";
  const type = params.get("type") ?? "";
  const inStock = params.get("stock") === "1";

  const set = (key: string, value: string) =>
    setParams(
      (previous) => {
        if (value) previous.set(key, value);
        else previous.delete(key);
        return previous;
      },
      { replace: true, preventScrollReset: true },
    );

  if (isPending) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;

  const waiting = new Set(mine?.filter(({ status }) => status === "pending").map(({ assetId }) => assetId));
  const shown = filterAssets(data, { search, type, inStock });

  return (
    <>
      <h1 className="page-title mb-5">Assets</h1>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          type="search"
          aria-label="Search assets"
          placeholder="Search by name"
          className="sm:max-w-xs"
          value={search}
          onChange={(event) => set("q", event.target.value)}
        />
        <Select
          aria-label="Asset type"
          className="sm:w-48"
          value={type}
          onChange={(event) => set("type", event.target.value)}
        >
          <option value="">All types</option>
          {ASSET_TYPES.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </Select>
        <label className="flex items-center gap-2 py-2">
          <input
            type="checkbox"
            className="h-5 w-5 accent-primary"
            checked={inStock}
            onChange={(event) => set("stock", event.target.checked ? "1" : "")}
          />
          Available only
        </label>
      </div>
      {shown.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((asset) => (
            <li key={asset._id}>
              <AssetCard asset={asset} isAdmin={Boolean(me?.isAdmin)} requested={waiting.has(asset._id)} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={data.length ? "No assets match" : "No assets yet"}>
          {data.length ? "Try a different search or filter." : "Assets appear here once an admin adds them."}
        </EmptyState>
      )}
    </>
  );
}
