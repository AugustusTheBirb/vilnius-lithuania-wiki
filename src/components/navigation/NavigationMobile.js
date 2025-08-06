import React, { useState } from "react"
import { navigationData } from "./navigationData.js";
import {header_1_wave_alt, header_waves_mobile, ixpose, hamburger_icon } from "../../static/images.js";
import { AnimatePresence, motion } from 'framer-motion'
import HamburgerButton from "./HamburgerButton.js";

function NavigationMobile() {
    const [activeDropdown, setActiveDropdown] = useState(null)
    const [showNav, setShowNav] = useState(false)
    
    const toggleDropdown = (index) => {
        if (activeDropdown === index) {
          setActiveDropdown(null);
        } else {
          setActiveDropdown(index);
        }
      };

    return (
        <nav id="top" className="relative w-full h-20">
            <div className="p-10 pt-5 w-full flex justify-between z-60">
                <img
                src={ixpose}
                alt="ixpose logo"
                className="mt-2 h-15 object-cover z-60"
                />
                {/* <button className="mt-2 h-10 z-60" onClick={() => setShowNav(!showNav)}>
                    <img className="h-full" src={hamburger_icon} alt="navigation icon" />
                </button> */}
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
                        

                        <motion.ul className="flex justify-around flex-col gap-5 overflow-hidden"
                        initial={{ height: 0 }}
                        animate={{ height: "auto"}}
                        exit={{ height: 0}}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        >
                        <div className="h-0" />
                        {item.items.map((nav_link, index_inner) => (
                            <li key={`${index_inner} inner`} className="transition-color ease duration-200 hover:bg-igem-dblue-highlight p-2 rounded-2xl">
                                <a href={nav_link.route}>{nav_link.label}</a>
                            </li>
                        ))}
                        </motion.ul>
                    )}
                    </AnimatePresence>
                    </motion.li>
                )))}
            </motion.ul>)}
            </AnimatePresence>
            <img
            src={header_waves_mobile}
            alt="waves"
            className="absolute -top-50 left-0 w-full h-150 object-cover md:object-fill z-10 overflow-visible"
            />
            <img
            src={header_1_wave_alt}
            alt="wave1"
            className={`pointer-events-none h-130 absolute top-0 left-0  w-full object-cover z-59`}
            />
        </nav>
        );
    
}

export default NavigationMobile