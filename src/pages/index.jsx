import * as React from "react"
import '../styles/global.css'
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import ScrollReveal from "../components/ScrollReveal"
import { ixpose } from "../static/images"
import AnimatedPath from "../components/AnimatedPath"
const IndexPage = () => {
  const WaveDivider = ({ flip = false, color = "black" }) => (
    <svg 
      className={`w-full ${color === "black" ? "bg-igem-white" : "bg-igem-black"}`}
      
      viewBox="0 0 1200 110" 
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
      <filter id="waveShadow"
        x="-50%" 
        y="-50%" 
        width="200%" 
        height="200%"
        filterUnits="objectBoundingBox">
        <feOffset dx="4.52" dy="-3.87"/>
        <feGaussianBlur result="blur" stdDeviation="12.91"/>
        <feFlood flood-color="#000" flood-opacity=".75"/>
        <feComposite in2="blur" operator="in"/>
        <feComposite in="SourceGraphic"/>
      </filter>
    </defs>
      <path
        filter="url(#waveShadow)"
        d="M0,50 Q300,10 600,50 T1200,50 L1200,120 L0,120 Z" 
        fill={color === "black" ? "#171717" : "#FFFFFF" }
      />
    </svg>
  );

  return (
    <>
    <Navigation/>
    <AccessibilityWidget />
    <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
      <div className="w-full h-[100vh] bg-igem-white flex text-center justify-center items-center text-[8rem] !text-black">PROMO VIDEO</div>
      <WaveDivider color="black"/>
      <div className="w-full gap-4 h-200 bg-igem-black flex flex-col text-center justify-start py-8 items-center text-base !text-white">
        <h2 className="text-[4rem] font-bold leading-tight flex-shrink-0 px-4">
          What is <img className="inline align-middle h-25 mx-1 translate-y-1" src={ixpose} alt="iXpose" /> ?
        </h2>
        <p className="text-xl max-w-200">A breakthrough diagnostic tool, powered by the innovative TIGR-Tas system, designed to detect DNA from any tick-borne pathogen accurately and cost-effectively.</p>
        <ScrollReveal className="bg-igem-white flex-1 w-3/4" direction="up" distance={50} duration={800} />
        <ScrollReveal waitFor={800} direction="up" distance={50} duration={800}>
          <h2 className="text-[4rem] font-bold leading-tight flex-shrink-0 px-4">But why do <span className="text-igem-dred">we need</span> it?</h2>
        </ScrollReveal>
      </div>
      <WaveDivider color="white"/>
      <div className="w-full gap-16 px-16 h-200 bg-igem-white flex text-center justify-center py-8 items-center text-base !text-white">
        <p className="text-xl text-black w-1/2 ">The tick <span className="text-igem-dred italic">Ixodes ricinus</span>, once active only seasonally, has become a year-round threat in temperate regions as its range and activity expand due to climate change.</p>
        <div className="bg-igem-dblue w-1/2 h-120"> graph</div>
      </div>
      <WaveDivider color="black" />
      <div className="w-full h-200 gap-16 px-16 bg-igem-black flex flex-col text-center justify-center py-8 items-center text-base !text-white">
        <AnimatedPath 
          strokeWidth="10px"
          pathData="m10,146 l3,-11 l2,-10 v-21 c8,2,16,-3,20,-10 c5,-7,5,-16,7,-25 c2,-8,7,-14,12,-20 l3,-4 l4,1 c5,0,9,0,13,-3 c4,-2,6,-6,9,-9 l4,-4 l2,-1 h2 h-1 l-1,3 l-1,6 c1,4,3,7,6,9 l9,5 l8,6 l4,8 v11 c0,4,1,9,4,12 l12,8 l12,7 c4,2,10,1,14,-2 l11,-9 l10,-10 c6,-7,5,-19,4,-28 l-3,-14 c-1,-4,-3,-9,-2,-13 c0,-2,0,-3,2,-4 c-1,1,0,0,0,0 c-1,0,1,0,0,0 h4 c6,1,9,-3,12,-7 c4,-6,11,-9,18,-6 l2,8 c2,3,6,3,8,1 c3,-4,5,-8,4,-13 l24,16 c3,2,7,4,9,7 l7,9 c4,7,9,14,18,16 c4,1,8,0,12,-3 l3,-4 l2,-1 h1 l7,3 l7,2 l16,-1 l1,7 l3,4 c3,1,7,3,9,6 l1,1 v3 c0,1,0,-1,0,0 c0,0,0,1,0,0 v1 h-1 l-1,1 l-3,4 l2,7 c1,3,-2,7,-3,10 c-2,3,-2,7,-1,11 c2,4,6,7,10,7 l5,-1 h1 c1,0,0,0,0,0 c0,1,0,0,0,0 h-1 v5 l1,5 c2,7,6,13,9,20 a47,47,0,0,1,3,6 v5 l-1,2 v2 l-6,6 l-7,7 l-6,10 l-1,6 v2 a10,10,0,0,1,0,1 l-1,1 l-2,2 h-1 v1 h-1 a9,9,0,0,1,-1,0 h-3 s-1,-1,0,0 l-4,-3 c-4,-4,-10,-4,-14,-1 c-5,3,-7,8,-8,13 l-12,3 c-4,0,-9,1,-12,-2 l-9,-8 l-8,-9 l-7,-10 l-8,-6 c-6,-3,-12,-3,-18,-5 l-4,-1 l-1,-1 c1,1,0,0,0,0 l-2,-1 l-4,-4 c-1,-3,-1,-7,-3,-10 c-3,-3,-7,-6,-11,-5 c-4,0,-8,2,-12,5 c-2,3,-5,6,-8,7 c-6,3,-13,3,-19,2 c-9,-2,-18,-7,-27,-8 c-9,0,-18,4,-20,13 c0,1,0,0,0,0 c-2,-5,-6,-9,-11,-10 c-2,-1,-5,0,-7,2 l-3,3 a34,34,0,0,1,0,1 l-4,-1 l-6,-4 c-5,-3,-10,-3,-15,-1 l-16,6 l-15,7 l-8,4 a18,18,0,0,1,-8,2 h-1 v-2 a25,25,0,0,1,-2,-5 Z
" />
      </div>
    </div>
    
    <Footer />
    
    </>
  )
}

export default IndexPage

export const Head = () => <title>Home Page</title>
