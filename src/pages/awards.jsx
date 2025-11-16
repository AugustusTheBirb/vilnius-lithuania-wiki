import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import { awards_gold_medal } from "../static/images";

function Awards() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Awards"/>
  <Paper showSideNav={false}>
    <h2 className="text-center text-5xl font-bold mt-4 mb-2">Medal</h2>
    <img src={awards_gold_medal} className="my-8 max-h-100 mx-auto" alt="" />
    <p className="text-2xl text-center font-bold ">Gold Medal</p>
  </Paper>
  </div>
  <Footer />
  </>

)}

export default Awards