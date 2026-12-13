export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

export const prettyCategory = (c: string) => c.replace(/-/g, " ");
