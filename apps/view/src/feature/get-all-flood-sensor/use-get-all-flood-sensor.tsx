import { FloodSensor } from "@/entities/flood-sensor";
import { getAllFloodSensors } from "@/service/http/flood-sensor";
import { useEffect, useState } from "react";











export function useGetAllFloodSensor() {
  const [data, setData] = useState<FloodSensor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    setError(null);
    try {
      const floodSensors = await getAllFloodSensors();
      setData(floodSensors);
    } catch (error) {
      setError("Failed to fetch flood sensors");
    } finally {
      setLoading(false);
    }
  }

  return { data, loading, error, fetchData };
}