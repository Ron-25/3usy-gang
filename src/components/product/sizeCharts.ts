export const sizeCharts = {
  tops: {
    title: "Tops — tees & hoodies",
    unit: "cm",
    headers: ["Size", "Chest width", "Body length", "Sleeve"],
    rows: [
      ["XS", "56", "68", "22"],
      ["S", "59", "70", "23"],
      ["M", "62", "72", "24"],
      ["L", "65", "74", "25"],
      ["XL", "68", "76", "26"],
      ["XXL", "71", "78", "27"],
    ],
    note: "Measured flat. All tops are cut oversized — size down for a closer fit.",
  },
  bottoms: {
    title: "Bottoms — cargo & denim",
    unit: "cm",
    headers: ["Size", "Waist", "Inseam", "Leg opening"],
    rows: [
      ["XS / 28", "72", "80", "26"],
      ["S / 30", "77", "81", "27"],
      ["M / 32", "82", "82", "28"],
      ["L / 34", "87", "83", "29"],
      ["XL / 36", "92", "84", "30"],
    ],
    note: "Inseams run long on purpose for a stacked hem.",
  },
  headwear: {
    title: "Headwear",
    unit: "cm",
    headers: ["Size", "Head circumference", "Adjustable"],
    rows: [["One size", "55 – 61", "Yes"]],
    note: "Caps adjust with a metal back buckle. Beanies stretch to fit.",
  },
} as const;
