
import { useContext } from "react";







export function DefaultFooter (){

  return (
  <div className="p-4 flex flex-col md:flex-row items-center justify-center text-xs gap-2 md:gap-7 text-tetriatry-light/60">

      <p>
        View Version : {import.meta.env.VITE_APP_VERSION}
      </p>
      <p>
        Server Version : {import.meta.env.VITE_SERVICE_VERSION}
      </p>
  </div>
  )
}