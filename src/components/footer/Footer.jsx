import React from "react";
import Sponsors from "./Sponsors.jsx"
import Socials from "./Socials.jsx";
import { header_1_wave_alt } from "../../static/images.js";

function Footer() {
    return (
      <>
        <div className="bg-igem-white">
        <svg
          id="Layer_1"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          xlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 1920 200"
          preserveAspectRatio="none"
          fill="var(--color-igem-dblue)"
          style = {{filter: "drop-shadow(6.74px 5.77px 38.5px rgba(0, 0, 0, 0.75))"}}
          className="h-10 md:h-30 w-full object-fill  z-10 relative translate-y-2"        >
          <path d="M1919 64.9c-56.6-21.4-140.3-47.6-211.6-53.8-155-13.6-231.1 16.1-379.3 60.2-152.1 45.3-314.9 53.6-470.8 24.2-73.2-13.8-144.5-35.8-217.3-51.8-211.1-46.3-433.2-40.6-641.8 15.5V254s1921.3-0 1921.3-0" />
        </svg>
        </div>
        <footer className="bg-igem-dblue pb-4 flex flex-col justify-center items-center z-20 relative">
          <Sponsors />
          <Socials />
          <p className="text-white text-center text-base">
            © 2025 - Content on this site is licensed under a Creative Commons
            Attribution 4.0 International license.
          </p>
          <p className="text-white text-center text-base">
            The repository used to create this website is available at{" "}
            <a
              className="underline text-sm leading-4"
              id="license"
              href="https://gitlab.igem.org/2025/vilnius-lithuania"
            >
              gitlab.igem.org/2025/vilnius-lithuania
            </a>
            . 
          </p>
          <p className="text-white text-center text-base">
          If you wish to contact us about making the website more accesible or provide feedback you can do so at <span className="underline">it.vu.igem@gmail.com</span>
          </p>
        </footer>
      </>
    );
}

export default Footer