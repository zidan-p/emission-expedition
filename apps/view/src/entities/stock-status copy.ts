export const StockStatus = {
  STORED: "stored", 
  IN_TRANSIT: "in-transit",
  INBOUND: "inbound", 
  OUTBOND: "outbond"
} as const;

export type StockStatus = typeof StockStatus[
  keyof typeof StockStatus
];