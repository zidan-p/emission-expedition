import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

import { useContext } from "react";







export function MainNavbar(){

  return (
    <div className={cn(
      "flex py-1 px-2 border-b justify-between border-b-slate-200",
      " md:static fixed z-10 left-0 right-0 h-12",
      "bg-secondary-light items-center"
      )}>
        Flood Mapper V1
    </div>
  )
}