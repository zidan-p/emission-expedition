import { isAxiosError } from "axios";





// Digichatbot Response
export interface DGCResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T
}


export interface DGCPage<T> {
  success: boolean;
  statusCode: number;
  data: T[];
  pagination: {
    dataPerPage: number,
    dataTotal: number,
    hasNextPage: boolean,
    hasPreviousPage: boolean,
    page: number,
    pageTotal: number
  }
}



export function extractAxiosRequestError(axiosError: any): Error{

  if(!(axiosError instanceof Error)){
    console.log(axiosError)
    return new Error("invalid error value");
  }
  if(!isAxiosError(axiosError)) return axiosError;
  const message = (axiosError.response?.data as any)?.message as string;

  if(message) return new Error(message);

  return axiosError;
}