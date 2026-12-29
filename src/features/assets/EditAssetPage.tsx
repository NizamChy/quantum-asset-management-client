import { useParams } from "react-router-dom";
import { LoadError, Spinner } from "@/components/ui/states";
import { AssetForm } from "./AssetForm";
import { useAsset } from "./queries";

export default function EditAssetPage() {
  const { id = "" } = useParams();
  const { data, isPending, error, refetch } = useAsset(id);
  if (isPending) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;
  return <AssetForm key={id} asset={data} />;
}
