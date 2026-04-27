import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Home, Settings } from "lucide-react"
import { Link } from "react-router-dom";








export function MainSidebar() {

  const {
    state,
    open,
    setOpen,
    openMobile,
    setOpenMobile,
    isMobile,
    toggleSidebar,
  } = useSidebar()

  return (
    <>
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex flex-row justify-between items-center overflow-hidden">
      <h1 className="truncate whitespace-nowrap font-semibold group-data-[collapsible=icon]:hidden">
        Flood Mapper
      </h1>
      <SidebarTrigger className="shrink-0" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              {/* Add a tooltip so users know what the icon means when collapsed */}
              <SidebarMenuButton 
                tooltip="Home" 
                render={
                  <Link to="/home">
                    <Home />
                    <span>Home</span>
                  </Link>
                }
              />
            </SidebarMenuItem>
          
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
    </>
  )
}