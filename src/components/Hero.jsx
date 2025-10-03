import React from "react";
import { white_wave} from "../static/images";
import { high_freq_background } from "../static/images";
function Hero({title}) {
    return (
      <header className="mt-60 justify-end flex flex-col items-center h-80 mb-0">
        <div className="border-4 border-white rounded-2xl">
          <h1 className="z-50 bg-opacity-10 bg-transparent  text-white p-8 text-5xl md:text-8xl">
            {title}
          </h1>
        </div>
        {/* <img src={white_wave} style={{filter: "drop-shadow(6.74px 5.77px 38.5px rgba(0, 0, 0, 1))"}}className="absolute top-145 md:top-129 z-5 w-full h-16 md:h-32 object-fill" alt="" /> */}
        <svg
        style={{
          filter: "drop-shadow(6.74px 5.77px 38.5px rgba(0, 0, 0, 0.75))"
        }}
          id="Layer_1"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1900 200"
          preserveAspectRatio="none"
          className="h-10 mt-8 md:h-30 w-full z-10 relative block"        >
          <path d="M1919 64.9c-56.6-21.4-140.3-47.6-211.6-53.8-155-13.6-231.1 16.1-379.3 60.2-152.1 45.3-314.9 53.6-470.8 24.2-73.2-13.8-144.5-35.8-217.3-51.8-211.1-46.3-433.2-40.6-641.8 15.5V254s1921.3-0 1921.3-0" 
          fill="white" />
        </svg>

      </header>
    );
}

export default Hero