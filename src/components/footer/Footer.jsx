import React from "react";
import Sponsors from "./Sponsors.jsx"
import Socials from "./Socials.jsx";
import { header_1_wave_alt } from "../../static/images.js";

const Footer = React.memo(function Footer() {
    return (
      <>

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
              rel="noopener noreferrer"
              target="_blank"
            >
              gitlab.igem.org/2025/vilnius-lithuania
            </a>
            .
          </p>
          <p className="text-white text-center text-base">
          If you wish to contact us about making the website more accessible or provide feedback you can do so at <span className="underline">it.vu.igem@gmail.com</span>
          </p>
        </footer>
      </>
    );
});

export default Footer