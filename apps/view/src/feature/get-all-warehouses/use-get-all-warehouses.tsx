import { Warehouse } from "@/entities/warehouse";
import { getAllWarehouses } from "@/service/http/warehouse";
import { useEffect, useState } from "react";











export function useGetAllWarehouses() {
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