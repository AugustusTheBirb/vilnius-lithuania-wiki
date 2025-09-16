import React from "react";
import { white_wave} from "../static/images";
function Hero({title}) {
    return (
      <header className="mt-60 justify-between flex flex-col items-center h-80 ">
        <div className="border-4 border-white rounded-2xl">
          <h1 className="z-50 bg-opacity-10 bg-transparent  text-white p-8 text-5xl md:text-8xl">
            {title}
          </h1>
        </div>
        <img src={white_wave} style={{filter: "drop-shadow(6.74px 5.77px 38.5px rgba(0, 0, 0, 1))"}}className="absolute top-145 md:top-129 z-5 w-full h-16 md:h-32 object-fill" alt="" />
        <div
          style={{
            backgroundColor: "var(--color-igem-white)",
            webkitMaskImage: `url(${white_wave})`,
            webkitMaskRepeat: "no-repeat",
            webkitMaskSize: "100% 100%",
            maskImage: `url(${white_wave})`,
            maskRepeat: "no-repeat",
            maskSize: "100% 100%",
          }}
          className="relative z-5 w-full h-16 md:h-32 object-fill"
        >
        </div>

      </header>
    );
}

export default Hero