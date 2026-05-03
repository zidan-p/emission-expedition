import { Warehouse } from "@/entities/warehouse";
import { getAllWarehouses, getAllWarehousesWithItem } from "@/service/http/warehouse";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { WarehouseKey } from "../warehouse-key";
import { DEFAULT_STALE_TIME } from "../stale-time";
import { WarehouseWithItems } from "../warehouse-with-items";
import { ItemKey } from "../item-key";








export function useGetAllWarehousesWithItems(){
  const query =  useQuery<WarehouseWithItems[]>({
    queryKey: [WarehouseKey, ItemKey],
    staleTime: DEFAULT_STALE_TIME, 
    queryFn: () => {
      return getAllWarehousesWithItem();
    }
  })

  return {...query}
}
