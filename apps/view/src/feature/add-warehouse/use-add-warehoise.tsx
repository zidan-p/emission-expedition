import { Warehouse } from "@/entities/warehouse";
import { createWarehouse, CreateWarehousePayload } from "@/service/http/warehouse";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { WarehouseKey } from "../warehouse-key";
import { extractAxiosRequestError } from "@/service/http/response";









export interface UseAddWarehouseProps {
  onSuccess?: () => void;
}


export function useAddWarehouse(props: UseAddWarehouseProps){

    
  const queryClient = useQueryClient();

  const mutation = useMutation<Warehouse, Error, CreateWarehousePayload>({
    mutationFn: async (vars) => {
      return createWarehouse(vars)
    }, 
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: [WarehouseKey], exact: true})
    }
  });

  async function createWarehouseFn(payload: CreateWarehousePayload){
    try {
      const result = await mutation.mutateAsync(payload);
      props?.onSuccess?.();
    } catch (error) {
      throw extractAxiosRequestError(error);
    }
  }

  return {
    createWarehouseFn,
  }

}