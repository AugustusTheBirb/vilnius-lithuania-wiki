import React, { useEffect, useState, useRef } from "react";
import { Link as ScrollLink } from "react-scroll";
import { tick } from "../../static/images.js";

export function SideNav({ className }) {
  const [sections, setSections] = useState([]);
  const [currentSection, setCurrentSection] = useState("");

  const containerRef = useRef(null);


  useEffect(() => {
    const sectionElements = document.querySelectorAll("h2[id]");
    const sectionLinks = Array.from(sectionElements).map((section) => ({
      name: section.textContent || "",
      to: section.id,
    }));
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
                <ScrollLink
                  to={section.to}
                  smooth={true}
                  duration={500}
                  offset={-100}
                  className="cursor-pointer block"
                >
                  <div
                    className={`
                        py-2 rounded-md flex items-center
                        ${
                          currentSection === section.to
                            ? "pr-8 font-semibold text-igem-dred hover:bg-gray-100"
                            : "pr-4 text-igem-black hover:text-gray-900 hover:bg-gray-100"
                        }
                      `}
                  >
                    <svg
                      className={`h-4 transition-all duration-300 ${
                        currentSection === section.to
                          ? "translate-x-6 opacity-100"
                          : "opacity-0"
                      }`}
                      viewBox="0 0 14 10"
                      fill={
                        currentSection === section.to
                          ? "var(--color-igem-dred)"
                          : "var(--color-igem-dblue)"
                      }
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M8 0 10 0 14 5 10 10 8 10 12 5 8 0" />
                      <path d="M4 0 6 0 10 5 6 10 4 10 8 5 4 0" />
                      <path d="M0 0 2 0 6 5 2 10 0 10 4 5 0 0" />
                    </svg>

                    <svg
                      className={`mr-2 h-4 transition-all duration-300 ${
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
                    </svg>

                    <span
                      className={`${
                        currentSection === section.to ? "translate-x-4" : ""
                      } transition-transform text-xl leading-relaxed`}
                    >
                      {section.name}
                    </span>
                  </div>
                </ScrollLink>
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
