export const formatPrice = (value: number, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
