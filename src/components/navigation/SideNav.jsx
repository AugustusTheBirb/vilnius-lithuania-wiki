import React, { useEffect, useState, useRef, useMemo } from "react";
import { Link as ScrollLink } from "react-scroll";
import { tick } from "../../static/images.js";
import SideNavLink from "./SideNavLink.jsx";
import { AnimatePresence, motion } from 'framer-motion'

const SideNav = React.memo(function SideNav({ className }) {
  const [sections, setSections] = useState([]);
  const [currentSection, setCurrentSection] = useState("");
  const [currentSubsection, setCurrentSubsection] = useState("");

  const containerRef = useRef(null);
  const observerRef = useRef(null);
  const sectionElementsRef = useRef([]);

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
        index === sectionYs.length-1 ? Infinity : sectionYs[index+1])).map((subsection) => ({
        name: subsection.textContent || "",
        to: subsection.id,}))
      }
  ));

    setSections(sectionLinks);
  }, []);


  useEffect(() => {
    if (sections.length === 0) return;

    // Cache section and subsection elements
    const sectionElements = sections.map((section) =>
      document.getElementById(section.to)
    );
    sectionElementsRef.current = sectionElements;

    // Create IntersectionObserver for better performance
    const observerOptions = {
      root: null,
      rootMargin: '-150px 0px -60% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      // Find all visible sections
      const visibleElements = entries
        .filter(entry => entry.isIntersecting)
        .map(entry => entry.target.id);

      if (visibleElements.length > 0) {
        // Separate h2 sections from h3 subsections
        const sectionIds = sections.map(s => s.to);
        const visibleMainSections = visibleElements.filter(id => sectionIds.includes(id));

        // Determine current section
        let newCurrentSection;
        if (visibleMainSections.length > 0) {
          // If an h2 is visible, use it
          newCurrentSection = visibleMainSections[0];
        } else {
          // If only h3s are visible, find which h2 section they belong to
          const visibleSubsections = visibleElements;
          for (const section of sections) {
            const subsectionIds = section.subsections.map(s => s.to);
            if (visibleSubsections.some(id => subsectionIds.includes(id))) {
              newCurrentSection = section.to;
              break;
            }
          }
        }

        if (newCurrentSection) {
          setCurrentSection(newCurrentSection);

          // Update subsection
          const activeSection = sections.find(obj => obj.to === newCurrentSection);
          if (activeSection && activeSection.subsections.length > 0) {
            const subsectionIds = activeSection.subsections.map(s => s.to);
            const visibleSubsection = subsectionIds.find(id => visibleElements.includes(id));

            if (visibleSubsection) {
              setCurrentSubsection(visibleSubsection);
            } else {
              setCurrentSubsection(activeSection.subsections[0]?.to || "");
            }
          }
        }
      }
    };

    observerRef.current = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections and subsections
    sectionElements.forEach(el => {
      if (el) observerRef.current.observe(el);
    });

    sections.forEach(section => {
      section.subsections.forEach(subsection => {
        const el = document.getElementById(subsection.to);
        if (el) observerRef.current.observe(el);
      });
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [sections]);

  if (sections.length === 0) return null;



  return (
    <div
      ref={containerRef}
      className={` col-start-1 col-end-6 hidden lg:block relative w-3/4 min-w-80 mx-auto justify-center`}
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
});

export default SideNav;
