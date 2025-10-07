import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import HexagonGrid from "../components/HexagonGrid";
import { teamData } from "../static/team";
import { header_team } from "../static/images";

function Team() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Team" bg_img={header_team}/>
  <Paper showSideNav={false}>
    <div className="w-full h-full">
      <h2 className="text-[4rem] font-bold mb-4 text-center">Members</h2>
      <HexagonGrid cols={5} data={teamData}/>
    </div>
  </Paper>
  </div>
  <Footer />
  </>

)}

export default Team