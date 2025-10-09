import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navigationData } from "./navigationData.js";
import {header_1_wave_alt, header_waves_alt, ixpose } from "../../static/images.js";
import { navigate } from "gatsby";
import { Link as ScrollLink } from "react-scroll";

function NavigationDesktop() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hovered, setHovered] = useState(null);
  
  const toggleDropdown = (index) => {
    if (activeDropdown === index) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(index);
    }
  };

  function useWindowWidth() {
  const [width, setWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
  }

  const width = useWindowWidth()

  const calculateOffset = (items) => {
    let totalLength = 0;
    const center = `${width < 1500 ? 16 : 21}`;
    const character_weight = 0.25;
    items.forEach((element) => {
      totalLength += element.label.length + 1; // label + spacing
    });
    return `${center - (totalLength * character_weight) / 2}%`;
  };

  


  return (
    <nav id="top" className="relative w-full h-20">
      <div className="p-10 pt-5 w-full flex justify-between z-30">
        <img
          src={ixpose}
          alt="ixpose logo"
          className="mt-2 h-20 object-cover z-50 cursor-pointer"
          tabIndex={0}
          onClick={(e) => {e.preventDefault(); navigate("/")}}
        />
        <ul className="flex z-30 gap-5">
          
          {navigationData.map((item, index) => (
            <div key={index} className="flex">
              <li
                className={`${
                  activeDropdown === index ? "underline" : "font-bold"
                }   text-2xl text-white hover:"drop-shadow(0 0 3px white)"`}
              >
                <button
                  className={`${
                    activeDropdown === index
                      ? "bg-igem-dblue-highlight"
                      : ""
                  } font-bold z-50 relative p-2 rounded-2xl cursor-pointer hover:bg-igem-dblue-highlight transition-colors ease duration-200`}
                  onClick={() => toggleDropdown(index)}
                >
                  {item.category}
                </button>
              </li>

              {(
                <svg
                  preserveAspectRatio="xMidYMid slice"
                  viewBox="0 0 1920 1080"
                  className={` ${activeDropdown === index ? "z-40" : "z-30"} ${width < 3700 ? width < 3100 ? width < 2550 ? width < 2100 ? width < 1700 ? width < 1300 ? "h-140" : "h-155" : "h-170" : "h-200" : "h-250" : "h-300" : "h-350"} absolute top-0 left-0 w-full object-cover`}
                >
                  <path
                    id="curve"
                    fill="transparent"
                    d="M0,325.08c56.57,21.36,140.32,47.57,211.62,53.84,155.02,13.63,231.13-16.09,379.29-60.22,152.05-45.29,314.95-53.65,470.84-24.18,73.16,13.83,144.54,35.8,217.27,51.75,211.05,46.3,433.19,40.58,641.8-15.53,0,0,114.04-35.15,96.9-172.3C1999.43,12.15,1920.82-2,1920.82-2H-.43"
                  />
                  <text
                    style={{
                      fontSize: `${width < 1500 ? "40px" : "30px"}`,
                      fontWeight: 500,
                    }}
                  >
                    <AnimatePresence mode="wait">
                      {activeDropdown === index && (
                        <motion.textPath
                          key={`textpath-${index}`}
                          xlinkHref="#curve"
                          side="left"
                          fill="white"
                          initial={{ startOffset: "0%", opacity: 0 }}
                          animate={{
                            startOffset: calculateOffset(item.items),
                            opacity: 1,
                          }}
                          exit={{ startOffset: "30%", opacity: 0 }}
                          transition={{ duration: 0.5, ease: "easeInOut" }}
                          style={{
                            pointerEvents: "none",
                            cursor: "pointer",
                          }}
                        >
                          {item.items.map((sublink, i) => (
                            <>
                            <tspan
                              className="focus:outline-none focus-visible:underline focus-visible:decoration-2"
                              tabIndex={"0"}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault(); // Prevent space from scrolling page
                                  navigate(sublink.route);
                                }
                              }}
                              key={i}
                              dy={i === 0 ? "-13px" : ""}
                              // dx={i === 0 ? "0" : "1rem"}
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(sublink.route);
                              }}
                              onMouseEnter={() => setHovered(i)}
                              onMouseLeave={() => setHovered(null)}
                              style={{
                                padding: "1rem",
                                textDecoration: hovered === i ? "underline" : "",
                                textDecorationThickness: hovered === i ? "2px" : "auto",
                                textUnderlineOffset: "3px",
                                transition: "text-decoration 0.1s ease",
                                cursor: "pointer",
                                pointerEvents: "auto",
                              }}
                            >
                              {sublink.label}
                            </tspan>
                            {i !== item.items.length-1 && (<tspan> | </tspan>)}
                            </>
                          ))}
                        </motion.textPath>
                      )}
                    </AnimatePresence>
                  </text>
                </svg>
              )}
            </div>
          ))}
        </ul>
      </div>

      <img
        src={header_waves_alt}
        alt="waves"
        className="absolute -top-50 left-0 w-full h-150 object-fill z-10 overflow-visible pointer-events-none"
      />
      <img
        src={header_1_wave_alt}
        alt="wave1"
        className={` ${width < 3700 ? width < 3100 ? width < 2550 ? width < 2100 ? width < 1700 ? width < 1300 ? "h-140" : "h-155" : "h-170" : "h-200" : "h-250" : "h-300" : "h-350"} absolute top-0 left-0  w-full object-cover z-20`}
      />

      <ScrollLink
          to="top"
          smooth={true}
          duration={500}
          offset={-100}
      >
          <motion.button
              className="fixed border-2 border-white bottom-6 right-6 z-50 bg-igem-dblue text-white p-4 rounded-full shadow-lg hover:bg-igem-dblue-highlight transition-colors"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.3 }}
              aria-label="Back to top"
          >
              <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
              >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
          </motion.button>
      </ScrollLink>

    </nav>
  );
}

export default NavigationDesktop;
