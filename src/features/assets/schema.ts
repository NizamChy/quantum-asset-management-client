import { z } from "zod";
import { ASSET_TYPES } from "./types";

export const assetSchema = z.object({
  name: z.string().trim().min(1, "Type the name.").max(120, "Use 120 characters or fewer."),
  image: z.url({ protocol: /^https$/, error: "Use a full link that starts with https://" }),
  // An empty box would otherwise count as 0.
  quantity: z
    .union([z.number(), z.string().trim().min(1, "Type a whole number.")])
    .pipe(
      z.coerce
        .number<string | number>("Type a whole number.")
        .int("Type a whole number.")
        .min(0, "The quantity cannot be negative.")
        .max(100_000, "That quantity is too high."),
    ),
  type: z.enum(ASSET_TYPES),
  date: z.iso.date("Choose a date."),
});

export type AssetFields = z.input<typeof assetSchema>;
export type AssetInput = z.output<typeof assetSchema>;
