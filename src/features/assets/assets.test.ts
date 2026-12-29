import { expect, test } from "vitest";
import { filterAssets } from "./filter";
import { assetSchema } from "./schema";
import type { Asset } from "./types";

const asset = (name: string, extra: Partial<Asset> = {}): Asset => ({
  _id: name,
  name,
  image: "https://example.com/a.png",
  quantity: 3,
  available: 3,
  type: "Returnable",
  date: "2026-01-31",
  ...extra,
});
const all = [
  asset("Office Chair"),
  asset("Desk", { available: 0 }),
  asset("Pen", { type: "Non-returnable" }),
];
const none = { search: "", type: "", inStock: false };
const names = (filter: Partial<typeof none>) => filterAssets(all, { ...none, ...filter }).map((a) => a.name);

test("no filter shows everything", () => {
  expect(names({})).toHaveLength(3);
});

test("search ignores capitals and word order", () => {
  expect(names({ search: " chair OFF " })).toEqual(["Office Chair"]);
});

test("type and stock filters combine", () => {
  expect(names({ type: "Returnable", inStock: true })).toEqual(["Office Chair"]);
});

const form = {
  name: "Desk",
  image: "https://a.b/c.png",
  quantity: "4",
  type: "Returnable",
  date: "2026-01-31",
};

test("the form turns a typed quantity into a number", () => {
  expect(assetSchema.parse(form).quantity).toBe(4);
});

test.each([
  { quantity: "" },
  { quantity: "-1" },
  { quantity: "1.5" },
  { quantity: "abc" },
  { image: "http://a.b/c.png" },
  { date: "" },
])("%o is refused", (bad) => {
  expect(assetSchema.safeParse({ ...form, ...bad }).success).toBe(false);
});
