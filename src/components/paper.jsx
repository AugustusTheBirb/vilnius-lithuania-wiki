import React from "react";
import SideNav from "./navigation/SideNav"
import { high_freq_background, low_freq_background } from "../static/images";

function Paper({ children, showSideNav=true}) {
    return (
        <div             style={{
          backgroundImage: `url(${high_freq_background})`,
          backgroundRepeat: 'repeat-y',
          backgroundSize: '100% auto'
        }} className="relative z-10 grid grid-cols-16 w-full justify-center pb-8 bg-igem-white">
          {showSideNav && <SideNav />}
          {<main
            className={`filter drop-shadow-2xl rounded-xl bg-igem-white p-4 overflow-hidden hyphens-auto break-words z-50
          ${showSideNav ? "col-start-2 col-end-16 lg:col-start-6" :
            "col-start-2 -col-end-2 lg:col-start-3 lg:-col-end-3 "} text-justify w-full `}

          >{children}</main>}
        </div>
    )
}

export default Paper