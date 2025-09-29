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

  const PercentageCard = ({percentage, text}) => (
    <li className="gap-8 flex flex-col justify-center items-center">
      <p className="text-[4rem] leading-tight">{percentage}</p>
      <p className="text-[2rem] leading-tight">{text}</p>
    </li>
  )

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
        <p className="text-2xl text-black w-1/2 ">The tick <span className="text-igem-dred italic">Ixodes ricinus</span>, once active only seasonally, has become a year-round threat in temperate regions as its range and activity expand due to climate change.</p>
        <div className="bg-igem-dblue w-1/2 h-120"> graph</div>
      </div>
      <WaveDivider color="black" />
      <div className="w-full gap-16 px-16 bg-igem-black flex flex-col text-center justify-center py-8 items-center text-base !text-white">
        <ul className="grid overflow-visible gap-8 grid-cols-3">
          <p className="col-span-3 text-[2.5rem] leading-tight">The magnitude of the threat has already been exposed in Northern Europe</p>
          <div className="flex justify-center items-center">
            <AnimatedPath
              viewBox="0 0 400 200"
              strokeWidth="10px"
              pathData="m10,146 l3,-11 l2,-10 v-21 c8,2,16,-3,20,-10 c5,-7,5,-16,7,-25 c2,-8,7,-14,12,-20 l3,-4 l4,1 c5,0,9,0,13,-3 c4,-2,6,-6,9,-9 l4,-4 l2,-1 h2 h-1 l-1,3 l-1,6 c1,4,3,7,6,9 l9,5 l8,6 l4,8 v11 c0,4,1,9,4,12 l12,8 l12,7 c4,2,10,1,14,-2 l11,-9 l10,-10 c6,-7,5,-19,4,-28 l-3,-14 c-1,-4,-3,-9,-2,-13 c0,-2,0,-3,2,-4 c-1,1,0,0,0,0 c-1,0,1,0,0,0 h4 c6,1,9,-3,12,-7 c4,-6,11,-9,18,-6 l2,8 c2,3,6,3,8,1 c3,-4,5,-8,4,-13 l24,16 c3,2,7,4,9,7 l7,9 c4,7,9,14,18,16 c4,1,8,0,12,-3 l3,-4 l2,-1 h1 l7,3 l7,2 l16,-1 l1,7 l3,4 c3,1,7,3,9,6 l1,1 v3 c0,1,0,-1,0,0 c0,0,0,1,0,0 v1 h-1 l-1,1 l-3,4 l2,7 c1,3,-2,7,-3,10 c-2,3,-2,7,-1,11 c2,4,6,7,10,7 l5,-1 h1 c1,0,0,0,0,0 c0,1,0,0,0,0 h-1 v5 l1,5 c2,7,6,13,9,20 a47,47,0,0,1,3,6 v5 l-1,2 v2 l-6,6 l-7,7 l-6,10 l-1,6 v2 a10,10,0,0,1,0,1 l-1,1 l-2,2 h-1 v1 h-1 a9,9,0,0,1,-1,0 h-3 s-1,-1,0,0 l-4,-3 c-4,-4,-10,-4,-14,-1 c-5,3,-7,8,-8,13 l-12,3 c-4,0,-9,1,-12,-2 l-9,-8 l-8,-9 l-7,-10 l-8,-6 c-6,-3,-12,-3,-18,-5 l-4,-1 l-1,-1 c1,1,0,0,0,0 l-2,-1 l-4,-4 c-1,-3,-1,-7,-3,-10 c-3,-3,-7,-6,-11,-5 c-4,0,-8,2,-12,5 c-2,3,-5,6,-8,7 c-6,3,-13,3,-19,2 c-9,-2,-18,-7,-27,-8 c-9,0,-18,4,-20,13 c0,1,0,0,0,0 c-2,-5,-6,-9,-11,-10 c-2,-1,-5,0,-7,2 l-3,3 a34,34,0,0,1,0,1 l-4,-1 l-6,-4 c-5,-3,-10,-3,-15,-1 l-16,6 l-15,7 l-8,4 a18,18,0,0,1,-8,2 h-1 v-2 a25,25,0,0,1,-2,-5 Z"
              text={{x: 200, y: 120, content: "Latvia"}}
              />
          </div>
          <PercentageCard percentage={"33%"} text={"ticks carried one pathogen"} />
          <PercentageCard percentage={"5%"} text={"ticks carried more than one pathogen"} />
          <PercentageCard percentage={"2%"} text={"ticks carried more than one pathogen"} />
          <PercentageCard percentage={"30%"} text={"ticks carried one pathogen"} />
          <div className="flex items-center justify-center">
            <AnimatedPath
              viewBox="0 0 150 500"
              height={400}
              strokeWidth="10px"
              pathData="M62,182 c0,5,4,10,8,13 l5,3 l6,5 l3,3 l-1,2 l-1,3 c0,3,0,5,2,8 l2,1 c2,2,0,1,1,0 l8,1 l-7,4 v-1 c-1,0,-1,0,0,0 l-1,1 h-5 c-3,0,-6,1,-8,3 c-2,1,-3,4,-4,6 c-4,9,-10,17,-16,25 c-6,7,-13,12,-18,20 c-3,4,-4,8,-5,12 l-1,3 c0,-1,0,0,0,0 v1 h-1 h2 l-2,-1 c-3,-4,-8,-5,-13,-2 l-7,13 c-4,10,-8,21,-5,32 c1,5,3,9,3,14 l2,15 l3,6 l1,2 l-2,3 a75,75,0,0,0,-11,30 c0,6,-1,13,6,15 l7,1 c2,0,3,1,5,3 l8,10 l2,-5 c-6,3,-3,10,1,13 c6,3,10,-2,15,-4 l-6,-4 v9 c0,3,3,4,5,4 l33,-9 l33,-10 c3,-1,4,-3,3,-5 l-1,-7 l-4,6 c9,1,19,2,28,-1 s16,-9,22,-15 l17,-23 a658,658,0,0,0,32,-49 c5,-8,10,-17,10,-27 c0,-8,-5,-15,-11,-20 l-9,-7 c-4,-2,-7,-3,-10,-6 l-3,-3 v-2 l2,-2 c3,-3,4,-8,4,-12 c1,-8,-4,-16,-11,-20 l2,4 c1,-4,2,-9,1,-14 c-1,-2,-3,-3,-5,-3 h-1 c1,0,0,0,0,0 h-1 v-1 l-2,-3 l3,-10 v-5 h-5 l-5,3 l6,3 l1,-21 l-5,2 l6,2 c4,1,7,-3,5,-6 l-18,-35 c-3,-5,-6,-10,-6,-15 c-1,-4,1,-8,3,-12 c3,-8,9,-16,7,-26 c-3,-9,-12,-13,-19,-17 l-4,-4 l-1,-1 l-1,-2 l-1,-3 c0,-6,3,-12,6,-17 c1,-2,0,-6,-3,-6 l-7,-1 l2,6 l4,-5 c1,0,3,-2,2,-3 c0,-6,3,-10,4,-15 c1,-6,0,-11,-3,-15 c-3,-5,-7,-8,-12,-11 c-4,-4,-9,-7,-15,-6 l-6,4 l-2,1 h-1 c-1,1,1,0,0,0 l-1,1 l-1,-1 c-1,0,-3,0,-4,2 a64,64,0,0,0,-14,35 l-1,7 l-2,6 l-4,2 c-3,-1,-5,2,-4,5 l-1,7 l5,-2 c-4,-3,-8,-5,-13,-6 l3,5 a9,9,0,0,0,-10,-10 c-2,0,-3,1,-4,3 v1 l-2,1 c1,0,0,0,0,0 l-1,1 s1,0,0,0 a12,12,0,0,1,-2,0 c1,0,0,0,0,0 h-4 l-1,-1 c-5,-3,-7,-9,-9,-15 s-6,-13,-13,-13 s-14,9,-8,15 l1,-6 l-5,1 c-3,0,-5,3,-3,6 c5,11,12,21,22,29 l4,1 l1,-1 c-1,1,0,0,0,0 s1,0,0,0 l1,1 h1 s1,1,0,0 v1 a28,28,0,0,1,4,3 c3,4,7,8,12,8 l-3,-4 c0,5,1,9,3,13 v-4 c-3,9,-4,17,-2,26 c0,3,5,4,7,2 h-3 c0,1,0,0,0,0 c-1,1,0,-1,0,0 l-1,1 c-2,3,-3,6,-2,10 l2,4 l2,1 l1,1 v1 c0,-1,1,0,0,0 l1,1 a11,11,0,0,1,0,2 v2 s0,1,0,0 v1 l-1,3 l-2,7 c-1,5,-2,10,-1,15 l5,8 l2,3 l1,1 c1,1,-1,-1,0,0 c0,0,0,1,0,0 v1 c0,2,1,4,3,5 s5,-1,5,-3 c1,-4,0,-7,-3,-10"
              />
          </div>
          <p className="col-span-3 text-[2.5rem] leading-tight">However, in Lithuania, the complete picture is still unclear.</p>
          <div className="flex col-span-3 justify-center">
            <AnimatedPath
                  viewBox="0 0 400 200"
                  strokeWidth="10px"
                  pathData="m10,146 l3,-11 l2,-10 v-21 c8,2,16,-3,20,-10 c5,-7,5,-16,7,-25 c2,-8,7,-14,12,-20 l3,-4 l4,1 c5,0,9,0,13,-3 c4,-2,6,-6,9,-9 l4,-4 l2,-1 h2 h-1 l-1,3 l-1,6 c1,4,3,7,6,9 l9,5 l8,6 l4,8 v11 c0,4,1,9,4,12 l12,8 l12,7 c4,2,10,1,14,-2 l11,-9 l10,-10 c6,-7,5,-19,4,-28 l-3,-14 c-1,-4,-3,-9,-2,-13 c0,-2,0,-3,2,-4 c-1,1,0,0,0,0 c-1,0,1,0,0,0 h4 c6,1,9,-3,12,-7 c4,-6,11,-9,18,-6 l2,8 c2,3,6,3,8,1 c3,-4,5,-8,4,-13 l24,16 c3,2,7,4,9,7 l7,9 c4,7,9,14,18,16 c4,1,8,0,12,-3 l3,-4 l2,-1 h1 l7,3 l7,2 l16,-1 l1,7 l3,4 c3,1,7,3,9,6 l1,1 v3 c0,1,0,-1,0,0 c0,0,0,1,0,0 v1 h-1 l-1,1 l-3,4 l2,7 c1,3,-2,7,-3,10 c-2,3,-2,7,-1,11 c2,4,6,7,10,7 l5,-1 h1 c1,0,0,0,0,0 c0,1,0,0,0,0 h-1 v5 l1,5 c2,7,6,13,9,20 a47,47,0,0,1,3,6 v5 l-1,2 v2 l-6,6 l-7,7 l-6,10 l-1,6 v2 a10,10,0,0,1,0,1 l-1,1 l-2,2 h-1 v1 h-1 a9,9,0,0,1,-1,0 h-3 s-1,-1,0,0 l-4,-3 c-4,-4,-10,-4,-14,-1 c-5,3,-7,8,-8,13 l-12,3 c-4,0,-9,1,-12,-2 l-9,-8 l-8,-9 l-7,-10 l-8,-6 c-6,-3,-12,-3,-18,-5 l-4,-1 l-1,-1 c1,1,0,0,0,0 l-2,-1 l-4,-4 c-1,-3,-1,-7,-3,-10 c-3,-3,-7,-6,-11,-5 c-4,0,-8,2,-12,5 c-2,3,-5,6,-8,7 c-6,3,-13,3,-19,2 c-9,-2,-18,-7,-27,-8 c-9,0,-18,4,-20,13 c0,1,0,0,0,0 c-2,-5,-6,-9,-11,-10 c-2,-1,-5,0,-7,2 l-3,3 a34,34,0,0,1,0,1 l-4,-1 l-6,-4 c-5,-3,-10,-3,-15,-1 l-16,6 l-15,7 l-8,4 a18,18,0,0,1,-8,2 h-1 v-2 a25,25,0,0,1,-2,-5 Z"
                  text={{x: 20, y: 120, content: "temporary latvia"}}
            />
          </div>
          <div className="flex col-span-3 justify-center">
            <p className="text-2xl max-w-200">Without comprehensive data, the public and the healthcare system are left in the dark about the true risks associated with a single tick bite — a gap we aim to close</p>
          </div>
        </ul>
      </div>
      <WaveDivider color="white" />

    </div>
    
    <Footer />
    
    </>
  )
}

export default IndexPage

export const Head = () => <title>Home Page</title>
