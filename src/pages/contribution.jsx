import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import { H2, P,Link } from "../components/restyledHTML";
import { header_contribution } from "../static/images";

function Contribution() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Contribution" bg_img={header_contribution}/>
  <Paper showSideNav={true}>
<H2 id="heading 0">Software</H2>
<P>When our team faced a setback due to a spectrophotometer malfunction that abruptly halted our experiments, we realized just how critical time management is. That is why we developed the RGBradford assay software, which can detect protein concentration using a phone’s camera. As accurate as a standard spectrophotometer, our software provides teams with a fast solution. All information about our RGBradford assay application is available on the <Link href="https://2025.igem.wiki/vilnius-lithuania/software/">Software</Link> page.</P>
<H2 id="heading 1">Hardware</H2>
<P>To make protein electrophoresis easier for future iGEM teams, we created a simple electrophoresis chamber. Our goal is to provide an easy-to-build, open-source foundation for vertical electrophoresis experiments. To help everyone interested, we’ve provided detailed assembly instructions, 3D files, and a materials list. To learn more about our vision and thought process behind this idea, visit our <Link href="https://2025.igem.wiki/vilnius-lithuania/hardware/">Hardware</Link> page.</P>
<H2 id="heading 2">Experiment Booklet ‘Science In Your Hands’</H2>
<P>To make science more inclusive and accessible, our team created the experiment booklet, ‘Science In Your Hands’, designed to bridge the gap between science and the general public. The booklet introduces fundamental science and biology concepts, featuring 24 experiments that can be conducted at home or in classrooms without costly laboratory equipment. We aim to demonstrate that science is not limited to scientists only. Our team encourages other iGEM teams to build upon the provided material freely and translate it into different languages, making science even more accessible. The booklet is available in our <Link href="https://2025.igem.wiki/vilnius-lithuania/inclusivity/">Inclusivity</Link> section.</P>
<H2 id="heading 3">Parts</H2>
<P>Our team conducted the first independent analysis of the TaTasR RNP complex in the history of iGEM. We engineered new composite parts, namely, <Link href="https://registry.igem.org/parts/bba-25676yxe">BBa_25676YXE</Link>, which allows for the production of TaTasR with an incorporated C-terminal Connectase tag and TwinStrepII_His purification tag. This design facilitates selective protein modification for downstream applications, such as the creation of a functional Lateral Flow Assay (LFA). The TIGR-Tas system offers precise, PAM-independent DNA recognition, while Connectase enables efficient site-specific protein coupling, which enhances assay stability and modularity. Together, these components lay the groundwork for IXPOSE — a portable diagnostic platform designed for adaptability in pathogen detection, both laboratory and field settings. For more details, refer to the <Link href="https://2025.igem.wiki/vilnius-lithuania/parts/">Parts</Link> page.</P>

  </Paper>
  </div>
  <Footer />
  </>

)}

export default Contribution