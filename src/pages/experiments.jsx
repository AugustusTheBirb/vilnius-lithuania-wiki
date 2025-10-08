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
  <H2 id="heading 0">June 23 - June 29 </H2>
<UL>
<LI>Prepared the initial batch of LB growth media and LB agar plates.   </LI>
<LI>Prepared chemically competent and electrocompetent <Em>E. coli</Em> DH5α cells.    </LI>
<LI>Acquired the <Em>E. coli</Em> STABL3 cloning strain.   </LI>
<LI>Received plasmids pMII378, pMIIS644, and pMIIS793 from Max Wilkinson (Zhang Lab, MIT), which were rehydrated and propagated in <Em>E. coli</Em> DH5α.</LI>
</UL>
<H2 id="heading 1">June 30 - July 6</H2>
<UL>
<LI>Performed site-directed mutagenesis (SDM) of the pMIIS793 plasmid to eliminate BsaI restriction sites and/or introduce a D11A mutation to create a cds of inactivated TaTasR protein version (dtaTasR), yielding pMIIS793_nB and pMIIS793_11_nB plasmids respectively.  </LI>
<LI>Rehydrated and propagated the pAll_targets plasmid in DH5α cells.  </LI>
<LI>Performed the first round of recombinase polymerase amplification (RPA) to optimize reaction conditions by testing a set of primers and using pAll_targets as the template at different concentrations.</LI>
</UL>
<H2 id="heading 2">July 7 - July 13</H2>
<UL>
<LI>Expression analysis of TaTasR and TIGRNA1x3 array ribonucleoprotein (RNP) complex from pMIIS793_nB and pMIIS794.  </LI>
<LI>Conducted TaTarR, dTaTasR protein, and TIGRNA1x3 RNP complex expression optimization from MIT plasmids pMIIS793_nB / pMIIS793_11_nB and pMIIS794.  </LI>
<LI>Continued optimization of the RPA reaction by adjusting methods for visualizing amplification results.</LI>
</UL>
<H2 id="heading 3">July 14 - July 20</H2>
<UL>
<LI>Purified TaTasR and dTaTasR RNPs.  </LI>
<LI>Tested TaTasR RNP DNA cleavage activity.  </LI>
<LI>Purified TaTasR apoprotein.  </LI>
<LI>Tested DNA cleavage activity of TaTasR apoprotein loaded with TIGRNA <Em>in vitro</Em>.  </LI>
<LI>LFA pilot run with TaTasR apoprotein loaded with TIGRNA <Em>in vitro</Em>.  </LI>
<LI>Performed PCR on pET-28b(+) using flanking primers to incorporate BsaI cut sites required for the construction of expression vectors.   </LI>
<LI>Performed PCR to obtain fpTasA and fpTasA_noSTOP sequences.   </LI>
<LI>Repeated the assembly of the C-terminal CntTag and the TIGRNA1x3 storage vector GG.   </LI>
<LI>Further optimized the RPA reaction by adjusting Bst polymerase concentration, template type (circular or linearized plasmid), and reaction temperature.  </LI>
<LI>RPA reactions were tested using approximately one-third of the initially designed <Em>Borrelia</Em> primer pairs targeting the <Em>tuf</Em>, <Em>flgG</Em>, and <Em>rpsM</Em> gene fragments.  </LI>
<LI>Sequencing confirmed the successful assembly of the storage vectors Sap1-fpTasA and Sap1-fpTasA_noSTOP.</LI>
</UL>
<H2 id="heading 4">July 21 - July 27</H2>
<UL>
<LI>Rehydrated and propagated the storage vector Sap1-J04450 obtained from the distribution kit.  </LI>
<LI>Annealed ssDNA C-terminal CntTag and TIGRNA1x3 array to generate double-stranded DNA fragments suitable for construct assembly.  </LI>
<LI>Amplified the Twin-StrepTagII sequence by PCR from the pMIIS793_nB plasmid.   </LI>
<LI>Conducted Golden Gate assembly (GGA) for the storage vectors Sap1-StrepTag, Sap1-TIGRNA and Sap1-CntCtag. Only Sap1-StrepTag was successfully assembled.  </LI>
<LI>Optimization of C-terminal CntTag oligo annealing conditions. Calculation implied plausible ssDNA homodimer formation.  </LI>
<LI>Optimization of RPA denaturation conditions was performed, followed by testing with the remaining primer pairs targeting the <Em>tuf</Em>, <Em>flgG</Em>, and <Em>rpsM</Em> gene fragments.</LI>
</UL>
<H2 id="heading 5">July 28 - August 3</H2>
<UL>
<LI>Repeated the annealing of ssDNA and used it for assembly of Sap1-TIGRNA1.   </LI>
<LI>Performed GGA to construct taTasR, dtaTasR, TIGRNA1x3, and Cnt_Ctag storage vectors.   </LI>
<LI>Acquired and propagated the pET-28b(+) vector.  </LI>
<LI>Amplified Cnt_Ctag sequence from PCP00048 template plasmid.  </LI>
<LI>GGA of expression vectors p28_taTasR_Cnt_Ctag, p28_dtaTasR_Cnt_Ctag and p28_fpTasA_Cnt_Ctag  </LI>
<LI>Conducted colony PCR to screen for positive clones of Lvl 1 vector assembly. Results confirmed to be false positives by Nanopore sequencing.</LI>
</UL>
<H2 id="heading 6">August 4 - August 10</H2>
<UL>
<LI>Amplification of pET-28b(+) expression vector. Linearised vector was predigested with BsaI to remove blunt ends that cause self-ligation during GG assembly.  </LI>
<LI>Repeated attempt at Lvl 1 vector construction using pET-28b(+) as a backbone. Another round of false positives.  </LI>
<LI>Since none of the expression construct sequencing confirmed positive results, the pJUMP29-1C vector from the distribution kit was propagated for expression vector construction.   </LI>
<LI>Transformed and purified assembly parts from the distribution kit:  EF_T7_Term, BN1_BC23, AB_T7_lacO.</LI>
</UL>
<H2 id="heading 7">August 11 - August 17</H2>
<UL>
<LI>Sequencing revealed that propagated EF_T7_Term and BN1_BC23 were not of the correct sequence. Redid their propagation.  </LI>
<LI>Trip to the Nordic iGEM Conference. </LI>
</UL>
<H2 id="heading 8">August 18 - August 24</H2>
<UL>
<LI>Unsuccessful GGA of Lvl 1 vectors using pJUMP29-1C(sfGFP) as a backbone.  </LI>
<LI>Ordered Lvl 1 constructs from Twist Bioscience.</LI>
</UL>
<H2 id="heading 9">August 25 - August 31</H2>
<UL>
<LI>Linearized pTargetF by PCR and used in for TIGRNA expression vector construction. Unsuccessfully.</LI>
</UL>
<H2 id="heading 10">September 1 - September 7</H2>
<UL>
<LI>Expressed TaTasR_Cnt_Ctag apoprotein from pET blank_taTasR_CntCtag  </LI>
<LI>Performed Connectase assay for C-terminally tagged TaTasR for expression visualisation.  </LI>
<LI>Tested all primer pairs targeting <Em>tuf</Em>, <Em>flgG</Em>, and <Em>rpsM</Em> gene fragments by PCR to confirm amplification efficiency.  </LI>
<LI>TaTasR protein expression optimization in different <Em>E. coli</Em> strains - KRX and HMS174.</LI>
</UL>
<H2 id="heading 11">September 8 - September 14</H2>
<UL>
<LI>Purified C-terminally tagged TaTasR protein and optimised storage conditions.  </LI>
<LI>Prepared and tested new primer pairs targeting the <Em>flaB</Em> gene fragments of four different <Em>Borrelia</Em> species; PCR produced clear amplification, while RPA showed no detectable products, indicating the need for further optimization.  </LI>
<LI>Started writing Wiki texts and reports.</LI>
</UL>
<H2 id="heading 12">September 15 - September 21</H2>
<UL>
<LI>Purification of apo C-terminally tagged TaTasR protein from pJUMP_taTasR_Cnt_Ctag.  </LI>
<LI>Attempted to visualize TaTasR RNP formation by native PAGE. No bands were observed in the gel.  </LI>
<LI>Confirmed DNA cleavage activity of <Em>in vitro</Em> reconstiuted TaTasR_Cnt_Ctag RNP  </LI>
<LI>Performed biotinylation reaction with Connectase to add a biotin tag to the TaTasR protein for the LFA test.   </LI>
<LI>Optimization of RPA reactions by extending incubation time, resulting in the first successful amplification.</LI>
</UL>
<H2 id="heading 13">September 22 - September 28</H2>
<UL>
<LI>Received linearised pJUMP46-2A vector from Twist Biosciences. Obtained circular pJUMP46-2A vector through digestion and self-ligation.   </LI>
<LI>Performed GGA for TIGRNA array expression vector pJUMP46_TIGRNA.  </LI>
<LI>Further C-terminally tagged TaTasR complex cleavage reaction optimization and quenching testing.  </LI>
<LI>Optimization of biotinylation tagging reaction with Connectase to increase product yield.   </LI>
<LI>Prepared and tested new <Em>Rickettsia</Em> spp. primer pairs and template sequences; by extending the RPA reaction time, successful amplification was achieved.  </LI>
<LI>Successfully upscaled biotinylation reaction and cleaned the product via HisPur NiNTA Spin Column. </LI>
</UL>
<H2 id="heading 14">September 29 - October 5</H2>
<UL>
<LI>First run of the LFA test with biotinylated TaTasR protein. The result proved a working test.   </LI>
<LI>Performed RPA with <Em>Rickettsia</Em> species-specific templates mixed with tick genomic DNA from the VU LSC Institute of Biosciences, using betaine as an additive; no amplification was observed.  </LI>
<LI>Performed the same RPA reaction using a new RPA kit, which resulted in successful amplification, indicating that the previous reagents had lost activity after several uses.  </LI>
<LI>Performed TaTasR_Cnt_Ctag Cleavage Assay.  </LI>
<LI>Measured the melting temperature of TaTasR_Cnt_Ctag.</LI>
</UL>

  </Paper>
  </div>
  <Footer />
  </>

)}

export default Experiments