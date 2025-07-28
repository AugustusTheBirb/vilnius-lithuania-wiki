import React from "react";
import { navigationData } from "./navigationData.js"
import { Link } from "gatsby"
import { useState } from "react";
import {
  header_1_wave,
  header_waves,
  ixpose
} from "../../static/images";


function Navigation() {
    
    const [activeDropdown, setActiveDropdown] = useState(null);

    const toggleDropdown = (index) => {

        console.log(index)
    if (activeDropdown === index) {
        setActiveDropdown(null);
    } else {
        setActiveDropdown(index);
    }}    
    
    return (
      <nav className="relative w-full h-100">
        <div className="p-10 w-full flex justify-between z-30">
          <img
            src={ixpose}
            alt="ixpose logo"
            className="h-20 object-cover z-30"
          />
          <ul className="flex z-30 gap-5">
            {navigationData.map((item, index) => (
              <div key={index}>
                <li  className={`${activeDropdown === index ? "font-bold" : ""} text-2xl text-igem-white`}>
                  <button
                  onClick={() => toggleDropdown(index)}
                  >{item.category}</button>
                </li>
                <svg
                  preserveAspectRatio="xMidYMid slice"
                  viewBox="0 0 1280 448.83"
                  className="absolute top-0 left-0 w-full h-full object-cover z-29 max-w-full"
                >
                  <path
                    id="curve"
                    fill="transparent"
                    d="M1431.96,51.74c-11.04-23.14-30.85-41.14-52.66-54.63-38.31-23.69-82.94-34.75-127.01-44.1-310.79-65.91-631.42-63.12-949.13-64.42-77.06-.32-156.14-.55-228.3,26.49S-62.15,2.92-70.71,79.5c-6.69,59.8,20.87,121.55,10.6,179.64l-2.03-.99c-.07,5.68-.17,11.36-.21,17.04,10.88,10.97,30.65,16.6,47.32,17.71,41.14,2.75,82.63.1,123.08-7.84,101.77-19.98,194.07-72.56,293.47-102.16,102-30.38,211.29-35.99,315.87-16.22,49.08,9.28,96.97,24.01,145.76,34.72,166.25,36.47,342.77,24.83,502.79-33.17,24.77-8.98,50.77-20.35,64.66-42.74,13.52-21.79,12.42-50.6,1.38-73.74ZM-51.83,263.18s.01-.01.02-.02c.76.38,1.52.76,2.28,1.15l-2.3-1.12Z"
                  />
                  <text
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      textColor: "#FFFFFF",
                      bottom: "10px",
                    }}
                  >
                    <textPath href="#curve" startOffset="75%" fill="white">
                      I Love CSS I Love CSS I Love CSS I Love CSS I Love CSS
                    </textPath>
                  </text>
                </svg>
              </div>
            ))}
          </ul>
        </div>

        <img
          src={header_waves}
          alt="waves"
          className="absolute top-0 left-0 w-full h-full object-cover z-10 overflow-visible"
        />
        <img
          src={header_1_wave}
          alt="wave1"
          className="absolute top-0 left-0 w-full h-full object-cover z-20"
        />
      </nav>
    );}


export default Navigation