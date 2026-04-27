import SunIcon from "@assets/icon/sun.svg?react";







export function Authorizing(){


  return (
    <section className="h-full w-full bg-secondary-base flex items-center justify-center">
    <div className="min-w-[200px] max-w-2xl">
      {/* <SunIcon width={80} className="motion-safe:animate-spin mx-auto" /> */}
      <p className="text-xl font-semibold text-center">Authorizing this session</p>
      <p className="text-center">please wait....</p>
    </div>
  </section>
  )
}