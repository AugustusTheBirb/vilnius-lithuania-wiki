import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import { safety_1, safety_2 } from "../static/images";

function Safety() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Safety"/>
  <Paper showSideNav={true}>
    <H2 id="heading 0">Introduction </H2>
    <P><Strong>Safety</Strong> is a <Strong>core value</Strong> of the Vilnius-Lithuania iGEM team. We identified and <Strong>managed potential hazards to ensure the well-being</Strong> of both our team and the environment. Throughout the project, we consulted with our Principal Investigators, Dr. Stephen Knox Jones and Dr. Constantinos Patinios, as well as experienced staff at Vilnius University's Life Sciences Center, and the iGEM Safety and Security Committee. <Strong>We strictly followed all required safety guidelines and recommendations</Strong>.</P>
    <H2 id="heading 1">Safe Project Design</H2>
    <P>Our project uses <Em>Escherichia coli</Em> to express the Tas proteins for our field assay. The genes, sourced from the <Em>Thermoproteota archaeon</Em> and <Em>Flavonifractor plautii,</Em> were provided by researcher Max E. Wilkinson at MIT's laboratory, led by Feng Zhang<Strong>.</Strong> As such, our work <Strong>only involved genetic material, not whole organisms</Strong>. For pathogen detection, we synthesized specific conserved DNA regions <Strong>rather than working with live organisms</Strong>. <Strong>Additional genes were obtained</Strong> from IDT or collaborating researchers, <Strong>rather than being isolated by us personally</Strong>. We prioritized risk mitigation, particularly in relation to antimicrobial resistance, and adhered to the iGEM White List. <Strong>No restricted components were used without prior approval from the iGEM Safety Committee</Strong>. All biological materials are listed or have explicit authorization. Lab safety remains our top priority: we <Strong>responsibly managed the risks of antibiotic resistance</Strong> and used them responsibly, <Strong>by following strict safety protocols</Strong>. Recognizing the inherent risks in scientific research, we implemented rigorous safeguards to minimize hazards to human health and the environment from our genetic constructs. At all stages of the project development, <Strong>we adhered to best practices for biosafety and biosecurity</Strong>, ensuring full compliance with all iGEM safety protocols and regulations.</P>
    <H2 id="heading 2">Safe Lab Work</H2>
    <P>The project was conducted in a <Strong>Biosafety Level 2 (BSL-2) laboratory</Strong> that meets all hygiene, fire, and safety standards stipulated by the Office under the Ministry of Environment, in accordance with the LST EN ISO/IEC 17025:2018 standard. <Strong>All biosafety measures were strictly followed</Strong>, with team members adhering to safety protocols, including the use of personal protective equipment such as lab coats, gloves, and eye protection. All bacterial <Strong>experiments were performed inside a biosafety cabinet</Strong> to prevent contamination. Laboratory technicians provided targeted training on safe laboratory work, emphasizing the practical application and reinforcement of key concepts related to chemical, fire, and electrical safety, disinfection, good microbiological techniques, as well as emergency response procedures.</P>
    <H2 id="heading 3">Microorganisms</H2>
    <P>Synthetic biology-related work was conducted using <Strong>non-pathogenic</Strong>, well-characterized <Em>Escherichia coli</Em> strains, including <Em>E. coli</Em> Stabl3, <Em>E. coli</Em> DH5alpha, <Em>E. coli</Em> BL21, <Em>E. coli</Em> KRX, <Em>E. coli</Em> HMS174, <Em>E. coli</Em> K12, <Em>E. coli</Em> MACH1 and <Em>E. coli</Em> C41. All strains are <Strong>classified as safe</Strong> to work with in BSL-1 laboratory conditions and were generously provided by laboratories at the Vilnius University Life Sciences Center.</P>
    <H2 id="heading 4">Safe Use of Harmful Reagents and Procedures</H2>
    <P>Some experimental techniques required hazardous materials or equipment. <Strong>We took all necessary precautions to ensure safety</Strong>. UV light was used for sterilization and DNA imaging, team members always wore PPE, and we implemented the use of blue light transilluminators when possible to reduce UV exposure. When handling ethidium bromide, <Strong>we followed safety data sheets</Strong>, used fume hoods, wore PPE, and <Strong>disposed of waste according to regulations</Strong>. Antibiotics were always handled with appropriate PPE, work surfaces were decontaminated before and after use, and antibiotic waste was segregated and disposed of correctly. For acrylamide, we <Strong>strictly followed the manufacturer's safety instructions</Strong> and ensured proper disposal of the gel. We proactively addressed hazards to ensure all laboratory activities were conducted safely.</P>
    <H2 id="heading 5">Safe Work with Tick Homogenates</H2>
    <P>We used homogenates of lower invertebrates (<Em>Ixodes ricinus)</Em> spiked with target DNA as a surrogate sample for our test. The homogenates originate from wild tick samples collected by researchers from the Bioscience Institute, Life Sciences Center, Vilnius University. Collected samples are fixed in 70% ethanol to inactivate pathogens present on the surface of the ticks and preserve the sample DNA. Subsequently, the fixed samples are transported to a laboratory, where they are frozen and later used for homogenization and downstream qPCR experiments aimed at detecting DNA from tick-borne pathogens. <Strong>The homogenates were tested for <Em>Borrelia</Em> sp. DNA</Strong> by qPCR (<Strong>Fig. 1)</Strong> and confirmed to be <Strong>Tick-borne encephalitis virus (TBEV) RNA-free</Strong> by RT-qPCR (<Strong>Fig. 2</Strong>). If either of the pathogens had been detected, the corresponding homogenates would not have been received or used in our experiments. As a precaution, the homogenates were also treated with RNAse and viral lysis buffer to ensure <Strong>inactivation of TBEV and other pathogens</Strong>. Our partners conducted their experiments in a <Strong>BSL-2 lab</Strong>, which is suitable for diagnostic and monitoring experiments that do not involve pathogen propagation.</P>

    <Figure src={safety_1}
    alt=""
    figNumber={1}
    caption={
      <p> <Strong> Fig. 1 A</Strong> - RT-qPCR amplification plots of three different tick genomic DNA samples tested for the presence of TBEV RNA using SYBR Green based detection. All reactions were run in technical triplicates. In none of the reactions amplifications were noted. <Strong>B</Strong> - Agarose gel electrophoresis of the RT-qPCR products, NTC – no-template control. No amplification was detected in any of the tick genomic DNA samples, indicating that TBEV RNA was not present.</p>
    }>
    </Figure>

    <Figure src={safety_2}
    alt=""
    figNumber={2}
    caption={
    <P><Strong>Fig. 2 A</Strong> - qPCR amplification plots of three tick genomic DNA samples tested for the presence of the <Em>Borrelia burgdorferi</Em><Em>sensu lato</Em> using SYBR Green-based detection. All reactions were run in technical triplicates. The second sample (blue lines) showed the highest <Em>Borrelia</Em> DNA load (Ct ~31–32), while in the two other genomic DNA samples, only one out of three replicates crossed the threshold, indicating a weak positive result. <Strong>B</Strong> - Agarose gel electrophoresis of the qPCR products, NTC – no-template control. Results show specific amplicons of approximately 270 bp in sample 2, indicating the presence of <Em>Borrelia burgdorferi</Em> <Em>sensu lato</Em> in this genomic DNA.</P>
    }></Figure>

    <H2 id="heading 6">Safe work with genomic DNA</H2>
    <P>When it comes to purified genomic DNA (gDNA), we submitted a <Strong>Check-In form</Strong> for using <Strong>the whole genome of <Em>Borrelia burgdorferi</Em></Strong> and <Strong>received permission</Strong> to work with it from iGEM SSC. The gDNA was exclusively purified from TBEV-free tick homogenates. The gDNA was provided to us by researchers from the Bioscience Institute, Life Sciences Center in the form of total gDNA isolated from <Em>Borrelia burgdorferi</Em> infected ticks. The <Em>Borrelia burgdorferi</Em> genome encodes various proteins that enable it to adhere to host surfaces and evade the host's immune system. These proteins are unlikely to be dangerous outside the context of <Em>B.burgdorferi</Em> cells. Furthermore, these proteins are <Strong>extremely unlikely to be accidentally synthesized</Strong> in the cell-free systems used in our experiments. <Strong>We took precautions</Strong> when working with <Em>B. burgdorferi</Em> gDNA <Strong>to eliminate any possible health hazards</Strong> to our team members. <Em>B. burgdorferi</Em> gDNA was handled exclusively in biosafety cabinets to contain any aerosols that may be formed during experimentation. <Strong>Work surfaces were sterilized</Strong>, and team members <Strong>conducted these experiments wearing safety gloves</Strong> to avoid skin contact. Additionally, we used <Em>Rickettsia</Em> sp. gene fragments that code for non-toxic proteins as another form of surrogate sample. These gene fragments have been obtained from Twist, a sponsor company of the iGEM competition. The same safety precautions as with <Em>B. burgdorferi</Em> gDNA are exercised when handling <Em>Rickettsia</Em> gene fragments.</P>
    <H2 id="heading 7">Data Security</H2>
    <P>During the project’s development, we conducted several <Strong>anonymous surveys</Strong> focused on specific topics. Our approach to data collection <Strong>did not require</Strong> <Strong>formal prior ethical approval</Strong>, as all information was managed in accordance with national laws and guidelines. <Strong>Participants were informed that all procedures adhered to the General Data Protection Regulation (GDPR).</Strong> These measures ensured <Strong>strict confidentiality</Strong> and <Strong>data protection</Strong> throughout the study.</P>

  </Paper>
  </div>
  <Footer />
  </>

)}

export default Safety
