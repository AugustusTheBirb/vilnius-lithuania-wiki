import * as React from "react"
import '../styles/global.css'
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"

const IndexPage = () => {
  return (
    <body className="">

    <Navigation/>
    <AccessibilityWidget />
    <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
      <Hero title="Description"/>
      <Paper  className="text-justify" >
      <h2 className="text-4xl font-bold mb-4" id="heading 0">Plasmids</h2>
        <div style={{  overflowX: "auto", webkitOverflowScrolling: "touch",}}>
        <table className="text-base min-w-full border-collapse border border-gray-300 my-4">
        <thead className="text-center">
        <tr><th className="px-4 py-2 border border-gray-300 font-semibold bg-gray-50">Plasmid name</th><th className="px-4 py-2 border border-gray-300 font-semibold bg-gray-50">Characteristics</th><th className="px-4 py-2 border border-gray-300 font-semibold bg-gray-50">Purpose</th><th className="px-4 py-2 border border-gray-300 font-semibold bg-gray-50">Source</th></tr>
        </thead>
        <tbody>
        <tr><td className="px-4 py-2 border border-gray-300">pMIIS793</td><td className="px-4 py-2 border border-gray-300"></td><td className="px-4 py-2 border border-gray-300">Expression of TaTasR with N-terminal Twin-StrepII-Sumo tag, PCR template for TaTasR gene amplification</td><td className="px-4 py-2 border border-gray-300">Zhang Feng lab, MIT</td></tr>
        <tr><td className="px-4 py-2 border border-gray-300">pMIIS794</td><td className="px-4 py-2 border border-gray-300"></td><td className="px-4 py-2 border border-gray-300">Expression of TaTasR TIGRNAs</td><td className="px-4 py-2 border border-gray-300">Zhang Feng lab, MIT</td></tr>
        <tr><td className="px-4 py-2 border border-gray-300">Sap1-J04450</td><td className="px-4 py-2 border border-gray-300"></td><td className="px-4 py-2 border border-gray-300">Backbone for Lvl0 construct assembly</td><td className="px-4 py-2 border border-gray-300">iGEM 2025 Distribution Kit</td></tr>
        <tr><td className="px-4 py-2 border border-gray-300">pET-28b(+)</td><td className="px-4 py-2 border border-gray-300">ori ColE1, lacI, T7 promoter, KanR</td><td className="px-4 py-2 border border-gray-300">Backbone for Lvl1 construct assembly</td><td className="px-4 py-2 border border-gray-300">VU LSC Institute of Biochemistry</td></tr>
        <tr><td className="px-4 py-2 border border-gray-300">pJUMP29-1C(sfGFP)</td><td className="px-4 py-2 border border-gray-300">ori pBBR322, sfGFP selection marker, KanR</td><td className="px-4 py-2 border border-gray-300">Backbone for Lvl1 construct assembly</td><td className="px-4 py-2 border border-gray-300">iGEM 2025 Distribution Kit</td></tr>
        <tr><td className="px-4 py-2 border border-gray-300">pAll\_Targets</td><td className="px-4 py-2 border border-gray-300">ori ColE1, AmpR</td><td className="px-4 py-2 border border-gray-300">Template for RPA reactions containing RecA, EF-Tu and rpsM genes for primer testing</td><td className="px-4 py-2 border border-gray-300">Twist Bioscience</td></tr>
        </tbody>
        </table>
        </div>
      <h2 className="text-4xl font-bold mb-4" id="heading 1">Site Dirrected Mutagenesis primer </h2>
      <p>The supercalifragilisticexpialidociousextravaganzamagnificent creature displayed incomprehensibilityextraordinaire behavior. This antidisestablishmentarianismcounterrevolutionary movement promoted floccinaucinihilipilificationanticonstitutionally principles throughout the pseudopseudohypoparathyroidismsuperciliousness community.</p>
      <p>The supercalifragilisticexpialidociousextravaganzamagnificent creature displayed incomprehensibilityextraordinaire behavior. This antidisestablishmentarianismcounterrevolutionary movement promoted floccinaucinihilipilificationanticonstitutionally principles throughout the pseudopseudohypoparathyroidismsuperciliousness community.</p>
      <h2 className="text-4xl font-bold mb-4" id="heading 2">Site Dirrected Mutagenesis primer </h2>
      <p>penfienfoiaenfoianfoiasoufhaoiefghaiuefhaofehaeeiuofhaoueifhaiuefbaoiefbaohiefbahiefbahiebfhiaebfhoaiebfiaebfioaebfoiabfhoabef</p>
      <p>penfienfoiaenfoianfoiasoufhaoiefghaiuefhaofehaeeiuofhaoueifhaiuefbaoiefbaohiefbahiefbahiebfhiaebfhoaiebfiaebfioaebfoiabfhoabef</p>

      <h2 className="text-4xl font-bold mb-4" id="heading 3">primer </h2>
      <p>penfienfoiaenfoianfoiasoufhaoiefghaiuefhaofehaeeiuofhaoueifhaiuefbaoiefbaohiefbahiefbahiebfhiaebfhoaiebfiaebfioaebfoiabfhoabef</p>
      <p>penfienfoiaenfoianfoiasoufhaoiefghaiuefhaofehaeeiuofhaoueifhaiuefbaoiefbaohiefbahiefbahiebfhiaebfhoaiebfiaebfioaebfoiabfhoabef</p>


        </Paper>
    </div>
    
    <Footer />
    
    </body>
  )
}

export default IndexPage

export const Head = () => <title>Home Page</title>
