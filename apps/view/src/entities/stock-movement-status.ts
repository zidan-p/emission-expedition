export const StockMovementStatus = {
  PENDING: "pending",
  IN_TRANSIT: "in-transit",
  COMPLETED: "completed",
  CANCELED: "canceled"
} as const;


export type StockMovementStatus = typeof StockMovementStatus[
  keyof typeof StockMovementStatus
];