import React from "react"
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import LottiePlayer from "../components/LottiePlayer";
import { animation_streptavidin, animation_anti_dig, animation_control_line,
  design_rpa_1,design_rpa_2,design_rpa_3,design_rpa_4,design_rpa_5,design_rpa_6,
  header_design,
 } from "../static/images";
import RpaAnimation from "../components/rpaAnimation"

function Design() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Design" bg_img={header_design}/>
  <Paper showSideNav={true}>
      <H2>Streptavidin</H2>
      <LottiePlayer
        animationUrl={animation_streptavidin}
        loop={false}
        autoplay={true}
        className="w-full"
      />
      <H2>Anti Dig</H2>
      <LottiePlayer
        animationUrl={animation_anti_dig}
        loop={false}
        autoplay={true}
        className="w-full"
      />
      <H2>Control line</H2>
      <LottiePlayer
        animationUrl={animation_control_line}
        loop={false}
        autoplay={true}
        className="w-full"
      />
      <H2>RPA cycle</H2>
      <RpaAnimation />
      {/* <div  className="">
        <div className="relative ml-20 max-w-100 mx-auto">
          <img src={design_rpa_1} className="max-w-[min(40rem, 90%)] mx-auto" alt="" />
          <img src={design_rpa_2} className="h-[10%] left-1/2 top-2/6 absolute" alt="" />
          <img src={design_rpa_3} className="max-w-[min(40rem, 90%)] mx-auto" alt="" />
          <img src={design_rpa_2} className="h-[10%] left-1/2 top-7/11 absolute" alt="" />
          <img src={design_rpa_4} className="max-w-[min(40rem, 90%)] mx-auto" alt="" />
          <img src={design_rpa_5} className="max-w-[min(40rem, 90%)] mt-30 mx-auto" alt="" />
          <img src={design_rpa_6} className=" absolute w-[30%] h-[80%] -left-1/3 top-1/8" alt="" />
        </div>
      </div> */}

  </Paper>
  </div>
  <Footer />
  </>

)}

export default Design