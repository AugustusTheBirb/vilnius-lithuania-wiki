import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import Accordion from "../components/Accordion";
function Materials() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Materials"/>
  <Paper showSideNav={false}>
<Accordion>
  <TableWrapper title="Plasmids">
  <Table>
  <THead>
  <TR><TH>Plasmid name</TH><TH>Characteristics</TH><TH>Purpose</TH><TH>Source</TH></TR>
  </THead>
  <TBody>
  <TR><TD>pMIIS793</TD><TD>pET backbone (ori pBR322, medium copy, lacI, T7 promoter, KanR), TaTasR expression device</TD><TD>Expression of TaTasR with N-terminal Twin-StrepII-Sumo tag, PCR template for TaTasR gene amplification</TD><TD>Zhang Feng lab, MIT</TD></TR>
  <TR><TD>pMIIS794</TD><TD>pACYC backbone (ori p15A, low copy, CmR), TIGRNA1x3 expression device</TD><TD>Expression of TaTasR TIGRNAs</TD><TD>Zhang Feng lab, MIT</TD></TR>
  <TR><TD>Sap1-J04450</TD><TD>ori ColE1_pMB1_pBR322_pUC, high copy, mRFP reporter device, CmR</TD><TD>Backbone for Lvl0 construct assembly</TD><TD>iGEM 2025 Distribution Kit</TD></TR>
  <TR><TD>pET-28b(+)</TD><TD>ori pBR322, medium copy, lacI, T7 promoter, KanR</TD><TD>Backbone for Lvl1 construct assembly</TD><TD>VU LSC Institute of Biochemistry</TD></TR>
  <TR><TD>pJUMP29-1C(sfGFP)</TD><TD>oriV 9 (pBR322/ROP), medium copy, sfGFP reporter device, KanR</TD><TD>Backbone for Lvl1 construct assembly</TD><TD>iGEM 2025 Distribution Kit</TD></TR>
  <TR><TD>pJUMP46-2A(sfGFP)</TD><TD>ori p15A, low copy, sfGFP reporter device, aadA (spectinomycin resistance)</TD><TD>Backbone for TIGRNA expression vector assembly</TD><TD>Ordered from Twist Bioscience as a linear fragment; sequence inspired by iGEM 2025 Distribution Kit</TD></TR>
  <TR><TD>pAll_Targets</TD><TD>ori ColE1, high copy, AmpR</TD><TD>Template for RPA reactions containing <Em>RecA</Em>, <Em>EF-Tu</Em> and <Em>rpsM</Em> genes for primer testing</TD><TD>Twist Bioscience</TD></TR>
  </TBody>
  </Table>
  </TableWrapper>
<TableWrapper title="DNA fragments for Golden Gate Assembly">
<Table>
<THead>
<TR><TH>Fragment name</TH><TH>Characteristics</TH><TH>Source</TH></TR>
</THead>
<TBody>
<TR><TD>Cnt_Ntag</TD><TD>(+) strand of connectase N-terminal tag coding sequence with 5’ CCAT fusion site, 3’ AATG fusion site and flanking SapI cut sies</TD><TD>IDT</TD></TR>
<TR><TD>Cnt_Ntag_Compl</TD><TD>(-) strand of connectase N-terminal tag coding sequence with 5’ CCAT fusion site, 3’ AATG fusion site and flanking SapI cut sies</TD><TD>IDT</TD></TR>
<TR><TD>Cnt_Ctag</TD><TD>(+) strand of connectase C-terminal tag coding sequence with 5’ AGGT fusion site, 3’ TTCG fusion site and flanking SapI cut sies</TD><TD>IDT</TD></TR>
<TR><TD>Cnt_Ctag_Compl</TD><TD>(-) strand of connectase C-terminal tag coding sequence with 5’ AGGT fusion site, 3’ TTCG fusion site and flanking SapI cut sies</TD><TD>IDT</TD></TR>
<TR><TD>CGGC_TIGRNA1x3_GCTT</TD><TD>(+) strand of TIGRNA1x3 coding sequence with 5’ CGGC fusion site, 3’ GCTT fusion site and flanking SapI cut sies</TD><TD>IDT</TD></TR>
<TR><TD>CGGC_TIGRNA1x3_GCTT_Compl</TD><TD>(-) strand of TIGRNA1x3 coding sequence with 5’ CGGC fusion site, 3’ GCTT fusion site and flanking SapI cut sies</TD><TD>IDT</TD></TR>
<TR><TD>AGGT_TIGRNA1x3_GCTT</TD><TD>(+) strand of TIGRNA1x3 coding sequence with 5’ AGGT fusion site, 3’ GCTT fusion site and flanking SapI cut sies</TD><TD>IDT</TD></TR>
<TR><TD>AGGT_TIGRNA1x3_GCTT_Compl</TD><TD>(-) strand of TIGRNA1x3 coding sequence with 5’ AGGT fusion site, 3’ GCTT fusion site and flanking SapI cut sies</TD><TD>IDT</TD></TR>
</TBody>
</Table>
</TableWrapper>
</Accordion>

  </Paper>
  </div>
  <Footer />
  </>

)}

export default Materials