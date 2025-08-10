import React, { useEffect, useState, useRef } from "react";
import { Link as ScrollLink } from "react-scroll";
import { tick } from "../../static/images.js";
import SideNavLink from "./SideNavLink.js";

export function SideNav({ className }) {
  const [sections, setSections] = useState([]);
  const [currentSection, setCurrentSection] = useState("");

  const containerRef = useRef(null);

  function getElementY(el) {
    const rect = el.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    return rect.top + scrollTop;
  }

  function getSubsections(subsections, sectionY, nextSectionY) {

    return subsections.filter((subsection) => (getElementY(subsection) > sectionY && getElementY(subsection) < nextSectionY))
  }

  useEffect(() => {
    const subSectionElements = document.querySelectorAll("h3[id]");
    const sectionElements = document.querySelectorAll("h2[id]");
    
    const sectionYs = Array.from(sectionElements).map((section) => (
      getElementY(section)
    ))

    const sectionLinks = Array.from(sectionElements).map((section, index) => (  
      {
      name: section.textContent || "",
      to: section.id,
      subsections: Array.from(getSubsections(Array.from(subSectionElements), sectionYs[index], 
        sectionYs[index === sectionYs.length-1 ? Infinity : index+1])).map((subsection) => ({
        name: subsection.textContent || "",
        to: subsection.id,})) 
      }
  ));

    console.log(sectionLinks)

    setSections(sectionLinks);
  }, []);


  useEffect(() => {
    const handleScroll = () => {
      if (sections.length === 0) return;

      const sectionElements = sections.map((section) =>
        document.getElementById(section.to)
      );
      
      const subsectionElements = sections.flatMap(section => section.subsections).map((obj) => (
        document.getElementById(obj.to)
      ))

      const allSectionElements = sectionElements.concat(subsectionElements)

      const sectionsAbove = allSectionElements.filter((section) => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top <= 150;
      });

      const current =
        sectionsAbove.length > 0
          ? sectionsAbove[sectionsAbove.length - 1]?.id || ""
          : sections[0]?.to || "";

      setCurrentSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sections]);

  if (sections.length === 0) return null;



  return (
    <div
      ref={containerRef}
      className={`col-start-1 col-end-6 lg:col-end-3 hidden md:flex relative w-full justify-center`}
    >
      <div
        className={`
          px-2 sticky top-24 z-40 h-auto max-h-[calc(100vh-120px)] overflow-y-auto
        `}
      >
        <nav>
          <h2 className="text-2xl font-extrabold pl-6 pb-2" >Contents</h2>
          <ul className="space-y-1">
            {sections.map((section) => (
              <li key={section.to}>
                <SideNavLink section={section} currentSection={currentSection}></SideNavLink>
                {section.subsections  && (
                <ul>{
                  section.subsections.map((subsection, index) => (
                    <li key={`subsection ${subsection.to}`}>
                      <SideNavLink currentSection={currentSection} section={subsection}/>
                    </li>
                  ))}
                </ul>
                )}
              </li>
            ))}
            <li>
              <ScrollLink
                to="top"
                smooth={true}
                duration={500}
                offset={-100}
                className="cursor-pointer block"
              >
                <div
                  className={`
        px-3 py-2 rounded-md flex items-center text-igem-black hover:text-gray-900 hover:bg-gray-100
      `}
                >
                  <img src={tick} className="ml-2 mr-2 h-6" alt="" />
                  <span className="text-xl leading-relaxed">Back to Top</span>
                </div>

              </ScrollLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default SideNav;
