import React, { useEffect, useState, useRef } from "react";
import { Link as ScrollLink } from "react-scroll";
import { tick } from "../../static/images.js";
import SideNavLink from "./SideNavLink.jsx";
import { AnimatePresence, motion } from 'framer-motion'

export function SideNav({ className }) {
  const [sections, setSections] = useState([]);
  const [currentSection, setCurrentSection] = useState("");
  const [currentSubsection, setCurrentSubsection] = useState("");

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

    setSections(sectionLinks);
  }, []);


  useEffect(() => {
    const handleScroll = () => {
      if (sections.length === 0) return;

      const sectionElements = sections.map((section) =>
        document.getElementById(section.to)
      );

      const sectionsAbove = sectionElements.filter((section) => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top <= 150;
      });

      const current =
        sectionsAbove.length > 0
          ? sectionsAbove[sectionsAbove.length - 1]?.id || ""
          : sections[0]?.to || "";

      setCurrentSection(current);
      
      const activeSection = sections.find(obj => obj.to === current)
      const activeSubsections = activeSection.subsections.map((subsection) =>
        document.getElementById(subsection.to)
      );

      const subsectionsAbove = activeSubsections.filter((subsection) => {
        if (!subsection) return false;
        const rect = subsection.getBoundingClientRect();
        return rect.top <= 150;
      });

      const activeSub =
        subsectionsAbove.length > 0
          ? subsectionsAbove[subsectionsAbove.length - 1]?.id || ""
          : activeSubsections[0]?.to || "";

      setCurrentSubsection(activeSub)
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
      className={` col-start-1 col-end-6 hidden lg:block relative w-80 mx-auto justify-center`}
    >
      <div
        className={`
          px-2 bg-igem-white rounded-2xl filter drop-shadow-2xl py-4 sticky top-24 z-40 h-auto max-h-[calc(100vh-120px)] overflow-y-auto
        `}
      >
        <nav>
          <h2 className="text-igem-black text-3xl font-extrabold pl-6 pb-2">Contents</h2>
          <ul className="space-y-1">
            {sections.map((section) => (
              <li key={section.to} className="overflow-hidden">
                <SideNavLink
                  section={section}
                  currentSection={currentSection}
                />


                <motion.ul
                  layout
                  initial={false}
                  animate={{
                    height: currentSection === section.to ? "auto" : 0,
                    // opacity: currentSection === section.to ? 1 : 0
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className={`
                        overflow-hidden
                        ${currentSection !== section.to ? "pointer-events-none" : ""}
                    `}
                  aria-hidden={currentSection !== section.to}
                >
                  {section.subsections?.map((subsection) => (
                    <li key={`subsection ${subsection.to}`}>
                      <SideNavLink
                        extraClasses="ml-4"
                        subsection={true}
                        currentSection={currentSubsection}
                        section={subsection}
                      />
                    </li>
                  ))}
                </motion.ul>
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
                  <span className="text-2xl leading-relaxed">Back to Top</span>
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
