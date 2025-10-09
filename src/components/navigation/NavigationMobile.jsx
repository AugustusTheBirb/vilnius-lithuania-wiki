import React, { useState, useEffect } from "react"
import { navigationData } from "./navigationData.js";
import {header_1_wave_alt, header_waves_alt, ixpose } from "../../static/images.js";
import { AnimatePresence, motion } from 'framer-motion'
import HamburgerButton from "./HamburgerButton.jsx";
import { navigate } from "gatsby";
import { Link as ScrollLink } from "react-scroll";

function NavigationMobile() {
    const [activeDropdown, setActiveDropdown] = useState(null)
    const [showNav, setShowNav] = useState(false)
    const [showBackToTop, setShowBackToTop] = useState(false)
    
    const toggleDropdown = (index) => {
        if (activeDropdown === index) {
          setActiveDropdown(null);
        } else {
          setActiveDropdown(index);
        }
      };

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
        <nav id="top" className="relative w-full h-20">
            <div className=" bg-igem-dblue p-10 pt-5 w-full flex justify-between z-[60]">
                <img
                src={ixpose}
                alt="ixpose logo"
                className="mt-2 h-15 object-cover z-60"
                onClick={(e) => {e.preventDefault(); navigate("/")}}
                />
                <HamburgerButton setIsOpen={setShowNav} isOpen={showNav}/>
            </div>
            <AnimatePresence mode="wait">
            {showNav && (
                <motion.ul className="sticky p-4 top-20 pt-20 right-0 h-max  bg-igem-dblue flex flex-col z-55 gap-5"
                layout
                initial={{ opacity: 0, y: -500 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -500 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}>
                
                {(navigationData.map((item, index) => (
                    <motion.li
                    layout
                    key={index}
                    className={`w-full text-2xl text-igem-white z-50 hover:"drop-shadow(0 0 3px white)"`}
                    >
                    <button
                        className={`${
                        activeDropdown === index
                            ? "bg-igem-dblue-highlight"
                            : ""
                        } font-bold w-full text-left z-50 relative p-2 rounded-2xl cursor-pointer hover:bg-igem-dblue-highlight transition-colors ease duration-200`}
                        onClick={() => toggleDropdown(index)}
                    >
                        {item.category}
                    </button>
                    <AnimatePresence mode="wait">
                    {activeDropdown === index && (
                        

                        <motion.ul className="ml-4 flex justify-around flex-col gap-5 overflow-hidden"
                        initial={{ height: 0 }}
                        animate={{ height: "auto"}}
                        exit={{ height: 0}}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        >
                        <div className="h-0" />
                        {item.items.map((nav_link, index_inner) => (
                            <li key={`${index_inner} inner`} tabIndex="0" onClick={() => navigate(nav_link.route)} onKeyDown={() => navigate(nav_link.route)} className="transition-color ease duration-200 hover:bg-igem-dblue-highlight p-2 rounded-2xl">
                                {nav_link.label}
                            </li>
                        ))}
                        </motion.ul>
                    )}
                    </AnimatePresence>
                    </motion.li>
                )))}
            </motion.ul>)}
            </AnimatePresence>
            {/* <img
            src={header_waves_alt}
            alt="waves"
            className="absolute -top-50 left-0 h-130 object-cover z-10 overflow-visible"
            /> */}
            <div className="overflow-hidden w-full">
              <svg className="absolute w-full  -top-50 left-0 h-140 z-10" preserveAspectRatio="none" id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" 
              viewBox="0 0 700 564.64">
                <defs>
                  <style dangerouslySetInnerHTML={{__html: `
                    .cls-1 {
                      fill: #761113;
                      filter: url(#drop-shadow-2);
                    }
                    .cls-2 {
                      fill: #669abb;
                      filter: url(#drop-shadow-3);
                    }
                    .cls-3 {
                      fill: #c12126;
                      filter: url(#drop-shadow-1);
                    }
                  `}} />
                  <filter id="drop-shadow-1" x="-175.79" y="24.33" width="1536" height="474" filterUnits="userSpaceOnUse">
                    <feOffset dx="4.52" dy="3.87"/>
                    <feGaussianBlur result="blur" stdDeviation="12.91"/>
                    <feFlood flood-color="#000" flood-opacity=".75"/>
                    <feComposite in2="blur" operator="in"/>
                    <feComposite in="SourceGraphic"/>
                  </filter>
                  <filter id="drop-shadow-2" x="-178.79" y="-34.28" width="1565" height="499" filterUnits="userSpaceOnUse">
                    <feOffset dx="4.52" dy="3.87"/>
                    <feGaussianBlur result="blur-2" stdDeviation="12.91"/>
                    <feFlood flood-color="#000" flood-opacity=".75"/>
                    <feComposite in2="blur-2" operator="in"/>
                    <feComposite in="SourceGraphic"/>
                  </filter>
                  <filter id="drop-shadow-3" x="-198.98" y="-212.43" width="1628" height="662" filterUnits="userSpaceOnUse">
                    <feOffset dx="5.01" dy="4.29"/>
                    <feGaussianBlur result="blur-3" stdDeviation="14.31"/>
                    <feFlood flood-color="#000" flood-opacity=".75"/>
                    <feComposite in2="blur-3" operator="in"/>
                    <feComposite in="SourceGraphic"/>
                  </filter>
                </defs>
                <path class="cls-3" d="M1293.76,410.98c.43-.39.84-.79,1.26-1.19l-.42-.66c.86-.7,1.83-1.28,2.88-1.71,2.92-2.94,5.66-6.04,8.27-9.27,3.25-4.32,6.47-8.67,9.76-12.95,2.72-30.25-4.38-61.45-16.72-89.48-15.81-35.93-39.72-67.59-63.41-98.89-24.22-32.01-49.51-64.95-84.7-84.27-25.25-13.86-54-19.77-82.38-24.69-234.35-40.64-474.18-25.79-712.02-23.53-81.32.77-163.44.14-242.84,17.7-79.4,17.56-157.21,55.41-206.76,119.9-49.55,64.48-64.97,158.55-23.7,228.62,4.42,7.51,9.69,14.93,17.3,19.2,8.22,4.61,18.09,4.96,27.51,4.88,38.4-.36,76.74-6.1,113.55-17.02,73.11-21.68,140.6-63.66,216.34-72.47,122.64-14.26,238.66,60.55,361.9,67.98,103.65,6.25,203.73-35.4,306.64-49.22,121.48-16.32,244.35,6.38,364.73,30.01.86-1.05,1.79-2.04,2.81-2.95Z"/>
                <path class="cls-1" d="M31.97,322.34c110.74-7,215.26,72.5,325.25,57.79,72.06-9.63,136.57-59.13,209.25-57.05,24.4.7,48.2,7.27,71.7,13.84,173.85,48.52,352.45,99.05,532.02,80.82,59.02-5.99,123.62-23.72,154.68-74.27,31.82-51.77,15.59-122.52-23.72-168.84-39.32-46.33-96.83-72.87-153.88-93.78C849.74-28.18,516.59-19.31,212.95,71.26,137.31,93.82,62.2,121.76-2.56,166.89c-32.47,22.62-62.01,49.73-86.31,81.03-25.02,32.23-38.78,66.49-53.44,103.87-.87.02-1.49-.37-1.86-1.16,6.34-5.63,29.54-1.71,38.8-2.64,15.73-1.59,31.25-4.8,46.64-8.32,29.29-6.7,60.36-17.32,90.69-17.32Z"/>
                <path class="cls-2" d="M202.2,311.75c103.4-13.16,206.1,33.41,310.05,31.93,139.58-1.99,271.59-90.15,411.18-89.08,60.12.46,119.22,17.54,178.83,27.13,59.61,9.59,122.28,11.19,177.61-17.68s101.37-94.64,100.23-168.45c-1.04-67.03-40.25-126.15-87.84-159.01-47.59-32.86-102.78-44.14-156.79-53.96-304.84-55.41-616.35-80.91-920.67-21.37C140.5-124.19,65.2-103.84,1.07-55.55-83.06,7.79-140.64,119.57-155.1,238.95c-4.73,39.02-15.15,128.27,17.67,153.92,18.08,14.13,47.71,7.39,67.47,4.3,27.92-4.37,55.29-13,82.22-22.89,62.71-23.02,124.33-54.17,189.94-62.52Z"/>
              </svg>
            </div>
            <img
            src={header_1_wave_alt}
            alt="wave1"
            className={`pointer-events-none h-130 absolute top-0 left-0  w-full object-cover z-59`}
            />
        </nav>

        {/* Back to Top Button */}
        <AnimatePresence>
            {showBackToTop && (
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
            )}
        </AnimatePresence>
        </>
        );

}

export default NavigationMobile