import React from "react";
import SideNav from "./navigation/SideNav"
import { high_freq_background, low_freq_background } from "../static/images";
function Paper({ children, showSideNav=true}) {
    return (
      <>
        <div style={{backgroundImage: `url(${low_freq_background})`}} className="relative z-10 grid grid-cols-16 w-full justify-center pb-8 bg-igem-white">
          {showSideNav && <SideNav />}
          {showSideNav && (<main className={`filter drop-shadow-2xl rounded-xl bg-igem-white p-4 overflow-hidden hyphens-auto break-words z-50 col-start-2 col-end-16 lg:col-start-6 text-justify w-full `}
          >
            {children}</main>)}
          {!showSideNav && (<main className="overflow-hidden hyphens-auto break-words z-50 col-start-2 -col-end-2 flex justify-center items-center text-justify w-full">{children}</main>)}
        </div>
      </>
    );
}

export default Paper