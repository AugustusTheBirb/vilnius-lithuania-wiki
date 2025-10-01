import React from "react";
import { Link as ScrollLink } from "react-scroll";


function SideNavLink({section, currentSection, extraClasses, subsection=false}) {
    return (
      <ScrollLink
        to={section.to}
        smooth={true}
        duration={500}
        offset={-100}
        className="cursor-pointer block"
      >
        <div
          className={`
        py-2 rounded-md flex items-center text-base
        ${
          currentSection === section.to
            ? "pr-4 text-igem-dred hover:bg-gray-100"
            : "pr-4 text-igem-black hover:text-gray-900 hover:bg-gray-100"
        }
        ${extraClasses ? extraClasses : ""}
        ${currentSection === section.to ? "font-bold" : ""}
        ${subsection ? "pl-4" : ""}
        ${subsection && currentSection == section.to ? "bg-gray-200" : ""}

        `}
        >
            {!subsection && (<svg
            className={`h-4 w-[1.4rem] flex-shrink-0 transition-all duration-300 ${
                currentSection === section.to
                ? "translate-x-6 opacity-100"
                : "opacity-0"
            }`}
            viewBox="0 0 14 10"
            fill={
                currentSection === section.to
                ? "var(--color-igem-dred)"
                : "var(--color-igem-dblue)"}
            xmlns="http://www.w3.org/2000/svg"
            >
            <path d="M8 0 10 0 14 5 10 10 8 10 12 5 8 0" />
            <path d="M4 0 6 0 10 5 6 10 4 10 8 5 4 0" />
            <path d="M0 0 2 0 6 5 2 10 0 10 4 5 0 0" />
            </svg>)}

            {!subsection && (<svg
            className={`mr-2 h-4 flex-shrink-0 transition-all duration-300 ${
                currentSection === section.to ? "translate-x-5" : ""
            }`}
            fill={
                currentSection === section.to
                ? "var(--color-igem-dred)"
                : "var(--color-igem-dblue)"
            }
            viewBox="0 0 10 10"
            xmlns="http://www.w3.org/2000/svg"
            >
            <path d={`M0 0 5 0 9 5 5 10 0 10 4 5 0 0`} />
            </svg>)}
            
          <span
            className={`${
              currentSection === section.to && !subsection ? "translate-x-4" : ""
            } transition-transform ${subsection ? "text-lg font-normal" : "text-2xl"} leading-relaxed`}
          >
            {section.name}
          </span>
        </div>
      </ScrollLink>
    );}

export default SideNavLink