import { requestExpeditionItem, requestExpeditionItemRequest } from "@/service/http/item";
import { extractAxiosRequestError } from "@/service/http/response";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DeliveryScheduleKey } from "../delivery-schedule-key";
import { DeliveryItemKey } from "../delivery-item-key";
import { StockMovement } from "../stock-movement";






export interface UseRequestExpeditionItemProps {
  onSuccess?: () => any;
}

export function useRequestExpeditionItem(props?: UseRequestExpeditionItemProps){

  const queryClient = useQueryClient();

  const mutation = useMutation<null, Error, requestExpeditionItemRequest>({
    mutationFn: async (vars) => {
      return requestExpeditionItem(vars)
    }, 
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: [DeliveryScheduleKey]})
      queryClient.invalidateQueries({queryKey: [DeliveryItemKey]})
      queryClient.invalidateQueries({queryKey: [StockMovement]})
    }
  });

  async function createWarehouseFn(payload: requestExpeditionItemRequest){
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