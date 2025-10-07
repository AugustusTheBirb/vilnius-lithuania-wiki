import { div, img } from "framer-motion/client";
import React from "react";
import { social_fb,social_ig,social_in } from "../../static/images";

const Socials = React.memo(function Socials() {
    const social_images = React.useMemo(() => [
        [social_fb, "https://www.facebook.com/VilniusiGEM", "Facebook"],
        [social_ig, "https://www.instagram.com/igem_vilnius/", "Instagram"],
        [social_in, "https://www.linkedin.com/company/vilnius-igem/", "LinkedIn"]
    ], []);

    return (
      <div className="flex justify-center items-center gap-4 w-full h-24 p-2 mb-4">
        {social_images.map((item, index) => (
          <a href={item[1]} className="h-full hover:scale-110 transition-transform" key={index} rel="noopener noreferrer" target="_blank">
            <img className="h-full" src={item[0]} alt={item[2]} loading="lazy" decoding="async" />
          </a>
        ))}
      </div>
    );
});

export default Socials