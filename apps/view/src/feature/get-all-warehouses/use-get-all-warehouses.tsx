import { Warehouse } from "@/entities/warehouse";
import { getAllWarehouses } from "@/service/http/warehouse";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { WarehouseKey } from "../warehouse-key";
import { DEFAULT_STALE_TIME } from "../stale-time";








export function useGetAllWarehouses(){
  const query =  useQuery<Warehouse[]>({
    queryKey: [WarehouseKey],
    staleTime: DEFAULT_STALE_TIME, 
    queryFn: () => {
      return getAllWarehouses();
    }
  })

  return {...query}
}


export function useGetAllWarehousesX() {
  const [data, setData] = useState<Warehouse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    setError(null);
    try {
      const floodSensors = await getAllWarehouses();
      setData(floodSensors);
    } catch (error) {
      setError("Failed to fetch flood sensors");
    } finally {
      setLoading(false);
    }
  }

  return { data, loading, error, fetchData };
}