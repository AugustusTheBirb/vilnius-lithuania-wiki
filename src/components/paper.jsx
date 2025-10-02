import React from "react";
import SideNav from "./navigation/SideNav"
import { high_freq_background, low_freq_background } from "../static/images";
import { white_wave } from "../static/images";
function Paper({ children, showSideNav=true}) {
    return (
        <div
        style={{
          backgroundImage: `url(${high_freq_background})`,
          backgroundRepeat: 'repeat-y',
          backgroundSize: '100% auto'
        }} className="relative z-10 grid grid-cols-16 w-full justify-center bg-igem-white">
          {/* <div
          style={{
            WebkitMaskImage: `url(${white_wave})`,
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "100% 100%",
            maskImage: `url(${white_wave})`,
            maskRepeat: "no-repeat",
            maskSize: "100% 100%",
          }}
          className="col-span-full relative z-5 w-full h-16 md:h-32 object-fill"
        ></div> */}

          {showSideNav && <SideNav />}
          {<main
            className={`filter drop-shadow-2xl rounded-xl bg-igem-white p-4 overflow-hidden hyphens-auto break-words z-50
          ${showSideNav ? "col-start-2 col-end-16 lg:col-start-6" :
            "col-start-2 -col-end-2 lg:col-start-3 lg:-col-end-3 "} text-justify w-full `}

          >{children}</main>}
          <svg
          id="Layer_1"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 200"
          preserveAspectRatio="none"
          style = {{filter: "drop-shadow(6.74px 5.77px 38.5px rgba(0, 0, 0, 0.75))"}}
          className="h-10 mt-8 col-span-full md:h-30 w-full z-10 relative "        >
          <path d="M1919 64.9c-56.6-21.4-140.3-47.6-211.6-53.8-155-13.6-231.1 16.1-379.3 60.2-152.1 45.3-314.9 53.6-470.8 24.2-73.2-13.8-144.5-35.8-217.3-51.8-211.1-46.3-433.2-40.6-641.8 15.5V254s1921.3-0 1921.3-0" fill="var(--color-igem-dblue)" />
        </svg>
        </div>

    )
}

export default Paper