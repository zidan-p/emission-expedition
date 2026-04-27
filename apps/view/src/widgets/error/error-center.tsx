import { ErrorInfo } from "@shared/components/http-error/error-info";
import { Link, useNavigate } from "react-router-dom";
import ChevronLeftIcon from "@assets/icon/chevron-left.svg?react";
import ChartIcon from "@assets/icon/chart-bar.svg?react"
import { cn } from "@shared/utils/tailwind-merge";
import { TableError } from "@shared/components/http-error/table-error";



export interface ErrorFullProps {
  error: Error;
}


export function ErrorFull(props: ErrorFullProps){

  const navigate = useNavigate();


  return(
    <div className="flex flex-col h-full pt-2 max-w-6xl mx-auto ">
      <div className="flex mb-2 justify-between text-tetriatry-light">
        <button 
          onClick={() => navigate(-1)}
          className={cn(
            "inline-flex gap-2 items-center rounded-t hover:text-primary-lightest transition-colors px-2 py-1 ",
          )}
        >
          <ChevronLeftIcon className="w-5 h-5" />
          Kembali
        </button>
        <Link 
          to={"/"}
          className=" inline-flex gap-2 items-center rounded hover:text-primary-lightest transition-colors px-2 py-1 "
        >
          Ke Dashboard
          <ChartIcon className="w-5 h-5" />
        </Link>
      </div>
      <TableError error={props.error} />
    </div>
  )  
}