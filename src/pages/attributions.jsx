import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import React, { useState, useEffect } from "react";
import { header_attribution } from "../static/images"
function Attributions() {
  
  const [iframeHeight, setIframeHeight] = useState(0);

  useEffect(() => {
    const eventType = "igem-attribution-form";
    const handleMessage = (e) => {
      try {
        const { type, data } = JSON.parse(e.data);
        if (type === eventType) {
          setIframeHeight(data + 50);
        }
      } catch (error) {}
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Attributions" bg_img={header_attribution}/>
  <Paper showSideNav={false}>
  <iframe
  style={{ height: `${iframeHeight}px` }}
  className="w-full"
  id="igem-attribution-form"
  src="https://teams.igem.org/wiki/5780/attributions"
  >
  </iframe>
  </Paper>
  </div>
  <Footer />
  </>

)}

export default Attributions