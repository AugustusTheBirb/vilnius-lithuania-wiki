import React from "react";
import SideNav from "./navigation/SideNav"

function Paper({ children, showSideNav=true}) {
    return (
      <>
        <div className="relative z-10 grid grid-cols-16 w-full justify-center pb-8 bg-igem-white">
          {showSideNav && <SideNav />}
          {showSideNav && (<main className={`overflow-hidden hyphens-auto break-words z-50 col-start-2 col-end-16 lg:col-start-6 text-justify w-full rounded-3xl`}>{children}</main>)}
          {!showSideNav && (<main className="overflow-hidden hyphens-auto break-words z-50 col-start-2 -col-end-2 flex justify-center items-center text-justify rounded-3xl w-full">{children}</main>)}
        </div>
      </>
    );
}

export default Paper