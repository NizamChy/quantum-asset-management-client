import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/field";
import { useSaveAsset } from "./queries";
import { assetSchema, type AssetFields, type AssetInput } from "./schema";
import { ASSET_TYPES, type Asset } from "./types";

export const AssetForm = ({ asset }: { asset?: Asset }) => {
  const navigate = useNavigate();
  const save = useSaveAsset(asset?._id);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AssetFields, unknown, AssetInput>({
    resolver: zodResolver(assetSchema),
    defaultValues: asset ?? { type: "Returnable", date: new Date().toLocaleDateString("en-CA") },
  });

  const submit = handleSubmit((values) =>
    save.mutate(values, {
      onSuccess: () => {
        toast.success(asset ? "Asset updated" : "Asset added");
        navigate("/assets");
      },
      onError: (error) => toast.error(error.message),
    }),
  );

  return (
    <Card className="mx-auto max-w-3xl p-5 md:p-8">
      <h1 className="page-title mb-5">{asset ? `Edit ${asset.name}` : "Add an asset"}</h1>
      <form onSubmit={submit} noValidate className="grid gap-4 md:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          {(field) => <Input {...field} {...register("name")} />}
        </Field>
        <Field label="Image link" error={errors.image?.message}>
          {(field) => <Input {...field} {...register("image")} type="url" placeholder="https://" />}
        </Field>
        <Field label="Quantity" error={errors.quantity?.message} hint="How many the company owns in total.">
          {(field) => (
            <Input {...field} {...register("quantity")} type="number" inputMode="numeric" min="0" />
          )}
        </Field>
        <Field label="Type" error={errors.type?.message}>
          {(field) => (
            <Select {...field} {...register("type")}>
              {ASSET_TYPES.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="Date added" error={errors.date?.message}>
          {(field) => <Input {...field} {...register("date")} type="date" />}
        </Field>
        <Button type="submit" disabled={save.isPending} className="md:col-span-2">
          {save.isPending ? "Saving..." : asset ? "Save changes" : "Add asset"}
        </Button>
      </form>
    </Card>
  );
};
