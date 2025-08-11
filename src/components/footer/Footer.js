import React from "react";
import Sponsors from "./Sponsors.js"
import Socials from "./Socials.js";
import { header_1_wave_alt } from "../../static/images";

function Footer() {
    return (
      <>
        <div className="bg-igem-white">
        <svg
          id="Layer_1"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          xlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 1920 400"
          fill="var(--color-igem-dblue)"
          style = {{filter: "drop-shadow(6.74px 5.77px 38.5px rgba(0, 0, 0, 0.75))"}}
          className="rotate-180 translate-y-2 md:translate-y-20 lg:translate-y-35 z-10 relative drop-shadow-bl"        >
          <path d="M0,325.08c56.57,21.36,140.32,47.57,211.62,53.84,155.02,13.63,231.13-16.09,379.29-60.22,152.05-45.29,314.95-53.65,470.84-24.18,73.16,13.83,144.54,35.8,217.27,51.75,211.05,46.3,433.19,40.58,641.8-15.53V-2s-1921.25,0-1921.25,0" />
        </svg>
        </div>
        <footer className="bg-igem-dblue pb-4 flex flex-col justify-center items-center z-20 relative">
          <Sponsors />
          <Socials />
          <p className="text-igem-white text-center text-base">
            © 2025 - Content on this site is licensed under a Creative Commons
            Attribution 4.0 International license.
          </p>
          <p className="text-igem-white text-center text-base">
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
        </footer>
      </>
    );
}

export default Footer