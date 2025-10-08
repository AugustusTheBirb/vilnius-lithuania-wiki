import React, { Suspense } from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import { header_experiments } from "../static/images";

function Experiments() {
  const PdfEmbed = React.lazy(() => import("../components/PdfEmbed"));
  
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Experiments" bg_img={header_experiments}/>
  <Paper showSideNav={true}>
  <H2 id="heading 0">Protocols</H2>
  <div className="h-4"></div>
  <Suspense fallback={<div className="flex justify-center items-center h-120"><div className="text-xl">Loading PDF...</div></div>}>
  <PdfEmbed pdfUrl="https://static.igem.wiki/teams/5780/pdf/protocols.pdf" />
  </Suspense>
  </Paper>
  </div>
  <Footer />
  </>

)}

export default Experiments