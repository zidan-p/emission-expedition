import { createBrowserRouter, RouteObject } from "react-router-dom";
import {lazy, Suspense} from "react";
import MainLayoutRoute from "./app-layout/main-layout";

const HomePage = lazy(() => import("@/pages/index"));

const route: RouteObject[] = [
  {
    element: <MainLayoutRoute />,
    children:[
      {
        path: "/",
        element: <HomePage />
      }
    ]
  }
];


const router = createBrowserRouter(route);


export default router;