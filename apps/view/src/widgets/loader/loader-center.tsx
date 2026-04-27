import { Centerizer } from "@shared/components/layouting";
import { DefaultLoader } from "@shared/components/loader";






export function LoaderCenter() {

  return (
    <Centerizer className="p-3 h-1/2">
      <div className="mx-auto text-center">
        <DefaultLoader className="w-8 h-8 mx-auto" />
        Loading...
      </div>
    </Centerizer>
  )

  return (
    <div className="flex flex-col w-full h-full justify-center max-w-6xl mx-auto py-10">
      <div className="animate-pulse bg-white h-full rounded px-2 py-3">
        <h1 className="text-xl font-bold text-center">
          Mengambil Data....
        </h1>
      </div>
    </div>
  )
}