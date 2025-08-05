import React, { useState } from "react"
import { navigationData } from "./navigationData.js";
import {header_1_wave_alt, header_waves_alt, ixpose, hamburger_icon } from "../../static/images.js";

function NavigationMobile() {
    const [activeDropdown, setActiveDropdown] = useState(null)
    const [showNav, setShowNav] = useState(false)

    return (
        <nav id="top" className="relative w-full h-20">
            <div className="p-10 pt-5 w-full flex justify-between z-30">
                <img
                src={ixpose}
                alt="ixpose logo"
                className="mt-2 h-15 object-cover z-30"
                />
                <button className="h-10 z-50" onClick={() => setShowNav(true)}>
                    <img className="h-full" src={hamburger_icon} alt="navigation icon" />
                </button>
            </div>
            <ul className="flex z-30 gap-5">
                
                {navigationData.map((item, index) => (
                <div key={index} className="flex">
                    <li
                    className={`${
                        activeDropdown === index ? "underline" : "font-bold"
                    } text-2xl text-igem-white z-50 hover:"drop-shadow(0 0 3px white)"
                                        : "none"`}
                    >
                    <button
                        className={`${
                        activeDropdown === index
                            ? "underline font-bold"
                            : "font-bold"
                        } z-50 relative p-2 rounded-2xl cursor-pointer hover:bg-igem-dblue-highlight transition-colors ease duration-200`}
                        onClick={() => setActiveDropdown(index)}
                    >
                        {item.category}
                    </button>
                    </li>
                </div>
                ))}
            </ul>
            <img
            src={header_waves_alt}
            alt="waves"
            className="absolute -top-50 left-0 w-full h-270 object-fill z-10 overflow-visible"
            />
            <img
            src={header_1_wave_alt}
            alt="wave1"
            className={`h-130 absolute top-0 left-0  w-full object-cover z-20`}
            />
        </nav>
        );
    
    // button
    // <nav className="absolute p-4 h-[100vh] w-[50vw]">
    //     <ul>
    //         {navigationData.map((item, index) => {
    //             <li key={`${index} cat`}>
    //                 {item.category}
    //                 {activeDropdown === index && (<ul>
                        
    //                 </ul>)}
    //             </li>
    //         })}
    //     </ul>
    // </nav>
}

export default NavigationMobile