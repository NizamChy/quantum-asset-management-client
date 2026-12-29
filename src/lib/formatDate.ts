const medium = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });

export const formatDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : medium.format(date);
};
