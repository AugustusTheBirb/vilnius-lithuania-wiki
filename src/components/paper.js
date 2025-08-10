import React from "react";
import SideNav from "./navigation/SideNav"

function Paper({ children, showSideNav=true}) {
    return (
      <>
        <div className="relative z-10 grid grid-cols-18 lg:grid-cols-8 w-full justify-center pb-8 bg-igem-white">
          {showSideNav && <SideNav />}
          <main className="z-50 col-start-2 md:col-start-6 col-end-18 lg:col-start-3 lg:col-end-8 text-justify w-full rounded-3xl">{children}</main>
        </div>
      </>
    );
}

export default Paper