import React from "react"
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import LottiePlayer from "../components/LottiePlayer";
import { animation_streptavidin, animation_anti_dig, animation_control_line } from "../static/images";

function Design() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Design"/>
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
  </Paper>
  </div>
  <Footer />
  </>

)}

export default Design