export const StockStatus = {
  INBOUND: "inbound", 
  STORED: "stored", 
  OUTBOND: "outbond"
} as const;

export type StockStatus = typeof StockStatus[
  keyof typeof StockStatus
];