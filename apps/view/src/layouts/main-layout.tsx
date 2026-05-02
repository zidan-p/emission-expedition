import { SidebarProvider } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { MainSidebar } from "@/widgets/sidebar/main-sidebar";
import { ReactElement, useContext } from "react";

type MainLayoutProps = {
  sidebarSlot?: ReactElement;
  navbarSlot?: ReactElement;
  contentSlot: ReactElement;
  footerSlot?: ReactElement;
  frameSlot?: ReactElement | null;
}



export function MainLayout(props: MainLayoutProps){

  return (
    <div className="w-full">
        {/* {props.frameSlot} */}
        <div className="flex h-full bg-primary-darkest flex-row">

          {/* sidebar for md */}
          <aside className={cn(
            " min-h-full transition-[width] duration-300 ease-in-out shrink-0 ", 
            )}
          >
              {props.sidebarSlot}
          </aside>

          {/* main content */}
          <div className={cn(
            // "bg-secondary-base grow overflow-y-auto rounded-t-md",
            " h-full w-full  rounded  bg-secondary shadow-[rgba(0,0,0,0.1)_-10px_0px_5px_0px] ",
          )}>
            {/* <nav>{props.navbarSlot}</nav> */}
            <main className={cn("pt-14 md:pt-0 min-h-full")}>
              {props.contentSlot}
            </main>
            <footer>{props?.footerSlot}</footer>
          </div>
        </div>
      </div>
  )


  return (
    <SidebarProvider>
      <MainSidebar/>
      <main className={cn("pt-14 md:pt-0 min-h-full")}>
        {props.contentSlot}
      </main>
    </SidebarProvider>
  )
}
