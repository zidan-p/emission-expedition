export const DeliveryScheduleStatus = {
  'DRAFT': 'DRAFT', 
  'LOADING': 'LOADING',      
  'IN_TRANSIT': 'IN_TRANSIT',   
  'ARRIVED': 'ARRIVED',
  'CANCELLED': 'CANCELLED',
} as const;

export type DeliveryScheduleStatus = typeof DeliveryScheduleStatus[
  keyof typeof DeliveryScheduleStatus
];