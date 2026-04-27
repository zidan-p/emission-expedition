
import { SidebarProvider } from "@/components/ui/sidebar";
import { MainLayout } from "@/layouts/main-layout";
import { DefaultFooter } from "@/widgets/footer";
import { BlankPage } from "@/widgets/loading";
import { MainNavbar } from "@/widgets/navbar";
import { MainSidebar } from "@/widgets/sidebar/main-sidebar";
import { Suspense } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";



export default function MainLayoutRoute(){
  // const o = useOutlet();

  // const {authStatus} = useInitializeSession();
  // const location = useLocation();

  // if(authStatus === AuthState.LOADING) return (
  //   <ScreenLayout>
  //     <Authorizing />
  //   </ScreenLayout> 
  // )

  // // pass the current route to the login page, so when user login,the page will be redirected to the initial route
  // if(authStatus === AuthState.UNAUTHORIZE) return (
  //   <Navigate to="/login" state={{from: location.pathname}} />
  // )

  return(
    <SidebarProvider>
      <MainLayout
        frameSlot={ null}
        navbarSlot={<MainNavbar />}
        contentSlot={
          <Suspense fallback={<BlankPage />}>
            <Outlet />
          </Suspense>
        }
        sidebarSlot={<MainSidebar />}
        footerSlot={<DefaultFooter />}
      />
    </SidebarProvider>
  )
}