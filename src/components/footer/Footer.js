import React from "react";
import Sponsors from "./Sponsors.js"
import Socials from "./Socials.js";

function Footer() {
    return (
    <footer className="pb-4 flex flex-col justify-center items-center" style={{ background: "linear-gradient(0deg, var(--color-igem-blue) 0%, var(--color-igem-white) 100%)"}}>
        <Sponsors />
        <Socials />
        <p className="text-igem-white text-center">© 2025 - Content on this site is licensed under a Creative Commons Attribution 4.0 International license.</p>
        <p className="text-igem-white text-center">The repository used to create this website is available at <a className='underline' href="https://gitlab.igem.org/2025/vilnius-lithuania">gitlab.igem.org/2024/vilnius-lithuania</a>.</p>
    </footer>
    )
}

export default Footer