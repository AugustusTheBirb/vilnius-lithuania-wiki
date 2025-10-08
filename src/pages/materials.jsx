import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, Em, OL, LI, TableWrapper, Link, Strong, Table, THead, TBody, TR, TH, TD} from "../components/restyledHTML";
import Accordion from "../components/Accordion";
import { header_materials } from "../static/images";
function Materials() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Materials" bg_img={header_materials}/>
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
<TR><TD>pMIIS644</TD><TD>pACYC backbone (ori p15A, high copy, lacI, T7 promoter, CmR), FpTasA and TIGRNA1x3 expression device</TD><TD>Expression of FpTasA with TIGRNA1x3 expression, PCR template for fpTasA gene amplification</TD><TD>Zhang Feng lab, MIT</TD></TR>
<TR><TD>Sap1-J04450</TD><TD>ori ColE1_pMB1_pBR322_pUC, high copy, mRFP reporter device, CmR</TD><TD>Backbone for Lvl0 construct assembly</TD><TD>iGEM 2025 Distribution Kit</TD></TR>
<TR><TD>pET-28b(+)</TD><TD>ori pBR322, medium copy, lacI, T7 promoter, KanR</TD><TD>Backbone for Lvl1 construct assembly</TD><TD>VU LSC Institute of Biochemistry</TD></TR>
<TR><TD>pJUMP29-1C(sfGFP)</TD><TD>oriV 9 (pBR322/ROP), medium copy, sfGFP reporter device, KanR</TD><TD>Backbone for Lvl1 construct assembly</TD><TD>iGEM 2025 Distribution Kit</TD></TR>
<TR><TD>pJUMP46-2A(sfGFP)</TD><TD>ori p15A, low copy, sfGFP reporter device, aadA (spectinomycin resistance)</TD><TD>Backbone for TIGRNA expression vector assembly</TD><TD>Ordered from Twist Bioscience as a linear fragment; sequence inspired by iGEM 2025 Distribution Kit</TD></TR>
<TR><TD>pAll_Targets (<Link href="https://registry.igem.org/parts/bba-25sbjtlq"><Strong>BBa_25SBJTLQ</Strong></Link>)</TD><TD>ori ColE1, high copy, AmpR</TD><TD>Template for RPA reactions containing <Em>flgG</Em>, <Em>tuf,</Em> and <Em>rpsM</Em> genes for primer testing</TD><TD>Twist Bioscience</TD></TR>
<TR><TD>pET blank (KAN)</TD><TD>pBR322 ori, rop, medium copy, lacI, T7 promoter,  KanR</TD><TD>Backbone for synthesized Lvl1 constructs</TD><TD>Twist Bioscience</TD></TR>
</TBody>
</Table>
</TableWrapper>

<TableWrapper title="DNA Fragments for Golden Gate Assembly">
<Table>
<THead>
<TR><TH>Fragment name</TH><TH>Characteristics</TH><TH>Source</TH></TR>
</THead>
<TBody>
<TR><TD>Cnt_Ntag</TD><TD>(+) strand of connectase N-terminal tag coding sequence with 5’ CCAT fusion site, 3’ AATG fusion site and flanking SapI cut sites</TD><TD>IDT</TD></TR>
<TR><TD>Cnt_Ntag_Compl</TD><TD>(-) strand of connectase N-terminal tag coding sequence with 5’ CCAT fusion site, 3’ AATG fusion site and flanking SapI cut sites</TD><TD>IDT</TD></TR>
<TR><TD>Cnt_Ctag</TD><TD>(+) strand of connectase C-terminal tag coding sequence with 5’ AGGT fusion site, 3’ TTCG fusion site and flanking SapI cut sites</TD><TD>IDT</TD></TR>
<TR><TD>Cnt_Ctag_Compl</TD><TD>(-) strand of connectase C-terminal tag coding sequence with 5’ AGGT fusion site, 3’ TTCG fusion site and flanking SapI cut sites</TD><TD>IDT</TD></TR>
<TR><TD>CGGC_TIGRNA1x3_GCTT</TD><TD>(+) strand of TIGRNA1x3 coding sequence with 5’ CGGC fusion site, 3’ GCTT fusion site and flanking SapI cut sites</TD><TD>IDT</TD></TR>
<TR><TD>CGGC_TIGRNA1x3_GCTT_Compl</TD><TD>(-) strand of TIGRNA1x3 coding sequence with 5’ CGGC fusion site, 3’ GCTT fusion site and flanking SapI cut sites</TD><TD>IDT</TD></TR>
<TR><TD>AGGT_TIGRNA1x3_GCTT</TD><TD>(+) strand of TIGRNA1x3 coding sequence with 5’ AGGT fusion site, 3’ GCTT fusion site and flanking SapI cut sites</TD><TD>IDT</TD></TR>
<TR><TD>AGGT_TIGRNA1x3_GCTT_Compl</TD><TD>(-) strand of TIGRNA1x3 coding sequence with 5’ AGGT fusion site, 3’ GCTT fusion site and flanking SapI cut sites</TD><TD>IDT</TD></TR>
</TBody>
</Table>
</TableWrapper>

<TableWrapper title="Site-directed Mutagenesis Primers">
<Table>
<THead>
<TR><TH>Primer name</TH><TH>Sequence (5’ → 3’)</TH><TH>Purpose</TH></TR>
</THead>
<TBody>
<TR><TD>TaTasR_remove_BsaI_F</TD><TD>CGG TCG ATT GGT CCC ATG AAG AAC GTA AAC</TD><TD>Site-directed mutagenesis of pMIIS793 to remove a BsaI cut site</TD></TR>
<TR><TD>TaTasR_remove_BsaI_R</TD><TD>TTC ATG GGA CCA ATC GAC CGC CAA TAT TGT</TD><TD>Site-directed mutagenesis of pMIIS793 to remove a BsaI cut site</TD></TR>
<TR><TD>TaTasR_D11A_remove_BsaI_F</TD><TD>CGG TCG CTT GGT CCC ATG AAG AAC GTA AAC</TD><TD>Site-directed mutagenesis of pMIIS793 to remove a BsaI cut site and introduce a D11A inactivating mutation in TaTasR gene</TD></TR>
<TR><TD>TaTasR_D11A_remove_BsaI_R</TD><TD>TTC ATG GGA CCA AGC GAC CGC CAA TAT TGT</TD><TD>Site-directed mutagenesis of pMIIS793 to remove a BsaI cut site and introduce a D11A inactivating mutation in TaTasR gene</TD></TR>
</TBody>
</Table>
</TableWrapper>

<TableWrapper title="Golden Gate Assembly Primers">
<Table>
<THead>
<TR><TH>Primer name</TH><TH>Sequence (5’ → 3’)</TH><TH>Purpose</TH></TR>
</THead>
<TBody>
<TR><TD>StrepTag_CCAT_SapI_F</TD><TD>AAG TGC TCT TCA TCG CCA TGG GCA GCA GCC ATC A</TD><TD>PCR of Twin-StrepII tag to introduce a flanking CCAT fusion sequence and a SapI cut site</TD></TR>
<TR><TD>StrepTag_GTCA_SapI_R</TD><TD>GAT CGC TCT TCA CTC ATG ACT TTC TCA AAC TGA GGG TGT</TD><TD>PCR of Twin-StrepII tag to introduce a flanking GTCA fusion sequence and a SapI cut site</TD></TR>
<TR><TD>SumoTag_GTCA_SapI_F</TD><TD>TAG CGC TCT TCA TCG GTC ATG TCG GAC TCA GAA GTC</TD><TD>PCR of the Sumo tag to introduce a flanking GTCA fusion sequence and a SapI cut site</TD></TR>
<TR><TD>SumoTag_TCCA_SapI_R</TD><TD>ATG CGC TCT TCA CTC ATG GAT CCA CCA ATC TGT TCT CT</TD><TD>PCR of the Sumo tag to introduce a flanking TCCA fusion sequence and a SapI cut site</TD></TR>
<TR><TD>Cnt_TCCA_Ntag_SapI_F</TD><TD>ATGCgctcttcatcgTCCATGGCGGGCGCGTTTGAT</TD><TD>PCR of N-terminal Connectase tag to introduce a flanking TCCA fusion sequence and a SapI cut site</TD></TR>
<TR><TD>Cnt_AATG_Ntag_SapI_R</TD><TD>GCATgctcttcactcaCATTCCAATTTCCACCACCAGC</TD><TD>PCR of N-terminal Connectase tag to introduce a flanking AATG fusion sequence and a SapI cut site</TD></TR>
<TR><TD>TaTasR_AATG_SapI_F</TD><TD>TTG TGC TCT TCT TCG AAT GGA TAA CGA TAT CAC AAT ATT GG</TD><TD>PCR of the TaTasR gene to introduce a flanking AATG fusion sequence and a SapI cut site</TD></TR>
<TR><TD>TaTasR_AGGT_SapI_R</TD><TD>ATG AGC TCT TCA CTC AAC CTC AGG GCT TGC ATG GCT T</TD><TD>PCR of the TaTasR gene to introduce a flanking AGGT fusion sequence and a SapI cut site</TD></TR>
<TR><TD>TaTasR_AGGT_SapI_no_stop_R</TD><TD>ATG AGC TCT TCA CTC AAC CTC CGG GCT TGC ATG GCT TAA T</TD><TD>PCR of the TaTasR gene without stop codon to introduce a flanking AGGT fusion sequence and a SapI cut site</TD></TR>
<TR><TD>FpTasA_AATG_SapI_F</TD><TD>ATC GGC TCT TCA TCG AAT GGA CAT TCA AAA GAA CAG GAT TCG C</TD><TD>PCR of FpTasA gene to introduce a flanking AATG fusion sequence and a SapI cut site</TD></TR>
<TR><TD>FpTasA_AGGT_SapI_R</TD><TD>ATG CGC TCT TCA CTC AAC CTC AAG ATG AGT GGT GGG G</TD><TD>PCR of FpTasA gene to introduce a flanking AGGT fusion sequence and a SapI cut site</TD></TR>
<TR><TD>FpTasA_AGGT_SapI_no_stop_R</TD><TD>ATG CGC TCT TCA CTC AAC CTC CAG ATG AGT GGT GGG GCT T</TD><TD>PCR of FpTasA gene without stop codon to introduce a flanking AGGT fusion sequence and a SapI cut site</TD></TR>
<TR><TD>Cnt_AGGT_Ctag_SapI_F</TD><TD>agtcgctcttcatcgaggtCGCGAACTGGCGAGCAAAG</TD><TD>PCR of C-terminal Connectase tag to introduce a flanking AGGT fusion sequence and a SapI cut site</TD></TR>
<TR><TD>Cnt_TTCG_Ctag_SapI_R</TD><TD>gactgctcttcactcacgaAATTTCCACCACCAG</TD><TD>PCR of N-terminal Connectase tag to introduce a flanking TTCG fusion sequence and a SapI cut site</TD></TR>
<TR><TD>StrepTag_TTCG_SapI_F</TD><TD>AAG TGC TCT TCA TCG TTC GAT GGG CAG CAG CCA TCA</TD><TD>PCR of Twin-StrepII tag to introduce a flanking TTCG fusion sequence and a SapI cut site</TD></TR>
<TR><TD>StrepTag_CGGC_SapI_R</TD><TD>GAT CGC TCT TCA CTC AGC CGT CAT TTC TCA AAC TGA GGG TGT</TD><TD>PCR of Twin-StrepII tag to introduce a flanking CGGC fusion sequence and a SapI cut site</TD></TR>
<TR><TD>pET_GCTT_BsaI_F</TD><TD>ATC GGG TCT CAG CTT GAT CCG GCT GCT AAC AAA</TD><TD>Linearization of pET-28b(+) expression vector while introducing a flanking GCTT fusion sequence and a BsaI cut site</TD></TR>
<TR><TD>pET_CCAT_BsaI_R</TD><TD>GAT CGG TCT CGA TGG CTA TAT CTC CTT CTT AAA GT</TD><TD>Linearization of pET-28b(+) expression vector while introducing a flanking CCAT fusion sequence and a BsaI cut site</TD></TR>
<TR><TD>pET_AATG_BsaI_R</TD><TD>GAT CGG TCT CGC ATT ATG CTA TAT CTC CTT CTT AAA G</TD><TD>Linearization of pET-28b(+) expression vector while introducing a flanking AATG fusion sequence and a BsaI cut site</TD></TR>
</TBody>
</Table>
</TableWrapper>

<TableWrapper title="Tas Target Amplification Primers">
<Table>
<THead>
<TR><TH>Primer name</TH><TH>Sequence (5’ → 3’)</TH><TH>Purpose</TH></TR>
</THead>
<TBody>
<TR><TD>amp_target_F</TD><TD>aaggagctgactgggttgaag</TD><TD>PCR amplification of Tomo targets</TD></TR>
<TR><TD>amp_target_R</TD><TD>TTCCCTTGGCTGTGGTTTCG</TD><TD>PCR amplification of Tomo targets</TD></TR>
<TR><TD>amp_target_FAM_F</TD><TD>/56-FAM/aaggagctgactgggttgaag</TD><TD>PCR amplification of Tomo targets white introducing a fluorescein amidite (FAM) modification</TD></TR>
<TR><TD>amp_target_biotin_F</TD><TD>/5Biosg/aaggagctgactgggttgaag</TD><TD>PCR amplification of Tomo targets while introducing a biotin modification</TD></TR>
<TR><TD>amp_target_atto_R</TD><TD>/5ATTO550N/TTCCCTTGGCTGTGGTTTCG</TD><TD>PCR amplification of Tomo targets while introducing a ATTO 550 modification</TD></TR>
</TBody>
</Table>
</TableWrapper>

<TableWrapper title="RPA Primers">
<Table>
<THead>
<TR><TH>Primer name</TH><TH>Sequence (5’ → 3’)</TH><TH>Purpose</TH></TR>
</THead>
<TBody>
<TR><TD>FlgGTarget1-1FWD</TD><TD>ATG ACC CAT CTC TAG TAT ATG CAT AAG TTC CAT CAG GTA GA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget1-1REV</TD><TD>CAA TCC ACA AAT TTA CTC ACT GAC GTT GCC ATT GAA GGA GA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget1-2FWD</TD><TD>AAT GAC CCA TCT CTA GTA TAT GCA TAA GTT CCA TCA GGT AGA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget1-2REV</TD><TD>AAT CCA CAA ATT TAC TCA CTG ACG TTG CCA TTG AAG GAG A</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget2-1FWD</TD><TD>ATG ACC CAT CTC TAG TAT ATG CAT AAG TTC CAT CAG GTA GAA GAA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget2-1REV</TD><TD>CAA TCC ACA AAT TTA CTC ACT GAC GTT GCC ATT GAA G</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget2-2FWD</TD><TD>AAT GAC CCA TCT CTA GTA TAT GCA TAA GTT CCA TCA GGT AGA AGA A</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget2-2REV</TD><TD>AAT GCA ATC CAC AAA TTT ACT CAC TGA CGT TGC CAT TGA AG</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget2-3FWD</TD><TD>CCC ATC TCT AGT ATA TGC ATA AGT TCC ATC AGG TAG AAG AA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget2-3REV</TD><TD>AAA TGC AAT CCA CAA ATT TAC TCA CTG ACG TTG CCA TTG AAG</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget2-4FWD</TD><TD>ACC CAT CTC TAG TAT ATG CAT AAG TTC CAT CAG GTA GAA GAA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget2-4REV</TD><TD>ATG CAA TCC ACA AAT TTA CTC ACT GAC GTT GCC ATT GAA G</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget2-5FWD</TD><TD>GAC CCA TCT CTA GTA TAT GCA TAA GTT CCA TCA GGT AGA AGA A</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget2-5REV</TD><TD>TGC AAT CCA CAA ATT TAC TCA CTG ACG TTG CCA TTG AAG</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget3-1FWD</TD><TD>ATG ACC CAT CTC TAG TAT ATG CAT AAG TTC CAT CAG GTA GAA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget3-1REV</TD><TD>CAA TCC ACA AAT TTA CTC ACT GAC GTT GCC ATT GAA GGA G</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget3-2FWD</TD><TD>AAT GAC CCA TCT CTA GTA TAT GCA TAA GTT CCA TCA GGT AGA A</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget3-2REV</TD><TD>AAT CCA CAA ATT TAC TCA CTG ACG TTG CCA TTG AAG GAG</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget4-1FWD</TD><TD>ATG ACC CAT CTC TAG TAT ATG CAT AAG TTC CAT CAG GTA GAA G</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget4-1REV</TD><TD>CAA TCC ACA AAT TTA CTC ACT GAC GTT GCC ATT GAA GGA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget4-2FWD</TD><TD>ACC CAT CTC TAG TAT ATG CAT AAG TTC CAT CAG GTA GAA G</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget4-2REV</TD><TD>ATG CAA TCC ACA AAT TTA CTC ACT GAC GTT GCC ATT GAA GGA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget4-3FWD</TD><TD>GAC CCA TCT CTA GTA TAT GCA TAA GTT CCA TCA GGT AGA AG</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget4-3REV</TD><TD>TGC AAT CCA CAA ATT TAC TCA CTG ACG TTG CCA TTG AAG GA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget4-4FWD</TD><TD>TGA CCC ATC TCT AGT ATA TGC ATA AGT TCC ATC AGG TAG AAG</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>FlgGTarget4-4REV</TD><TD>GCA ATC CAC AAA TTT ACT CAC TGA CGT TGC CAT TGA AGG A</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flgG</Em> gene fragment</TD></TR>
<TR><TD>EfTuTarget1FWD</TD><TD>AAC CGA TGT TAC TGG AGT TGT TGC TTT AGA GGG C</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>tuf</Em> gene fragment</TD></TR>
<TR><TD>EfTuTarget1REV</TD><TD>CAT AGC TAT TGA AGA GAT CAG CTC AAC AAT AAT ATC AAC ATT ATC ACC</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>tuf</Em> gene fragment</TD></TR>
<TR><TD>30S-S13Target1FWD</TD><TD>AAA TGG CTA GAA TAT CGG GAA TAG ATT TAC CAA ATA A</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>rpsM</Em> gene fragment</TD></TR>
<TR><TD>30S-S13Target1REV</TD><TD>ACT TCC AAA GCT CTT GTT CTA CCT ATA CCA TAA ATA GAA GTA AGA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>rpsM</Em> gene fragment</TD></TR>
<TR><TD>30S-S13Target2FWD</TD><TD>TAA AAT GGC TAG AAT ATC GGG AAT AGA TTT ACC AAA TAA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>rpsM</Em> gene fragment</TD></TR>
<TR><TD>30S-S13Target2REV</TD><TD>TTC CAA AGC TCT TGT TCT ACC TAT ACC ATA AAT AGA AGT AAG A</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>rpsM</Em> gene fragment</TD></TR>
<TR><TD>30S-S13Target3FWD</TD><TD>ATA AAA TGG CTA GAA TAT CGG GAA TAG ATT TAC CAA ATA A</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>rpsM</Em> gene fragment</TD></TR>
<TR><TD>30S-S13Target3REV</TD><TD>TCC AAA GCT CTT GTT CTA CCT ATA CCA TAA ATA GAA GTA AGA</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>rpsM</Em> gene fragment</TD></TR>
<TR><TD>Borrelia RecA FWD <ScrollLink to={"reference-1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[1]</ScrollLink></TD><TD>ATTGTATTAGATGAAGCTCTTGGCATTGGTGGA</TD><TD>Isothermal amplification of <Em>Borrelia burgdorferi recA</Em> gene fragment</TD></TR>
<TR><TD>Borrelia RecA REV <ScrollLink to={"reference-1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[1]</ScrollLink></TD><TD>AATAGGATCGAGATCAAGTTCTGCTTCAATA</TD><TD>Isothermal amplification of <Em>Borrelia burgdorferi recA</Em> gene fragment</TD></TR>
<TR><TD><Em>flaB</Em> FWD 1</TD><TD>CAA AGA GCA AAT TTA GGT GCT TTC CAA AAT</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flaB</Em> gene fragment</TD></TR>
<TR><TD><Em>flaB</Em> REV 1</TD><TD>ATC TGT CAT TGT AGC ATC TTT TAT TTG AGC</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flaB</Em> gene fragment</TD></TR>
<TR><TD><Em>flaB</Em> FWD 2</TD><TD>GTG ATC AAA GAG CAA ATT TAG GTG CTT TCC</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flaB</Em> gene fragment</TD></TR>
<TR><TD><Em>flaB</Em> REV 2</TD><TD>CAT CTG TCA TTG TAG CAT CTT TTA TTT GAG</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flaB</Em> gene fragment</TD></TR>
<TR><TD><Em>flaB</Em> FWD 3</TD><TD>TAA GTG ATC AAA GAG CAA ATT TAG GTG CTT</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flaB</Em> gene fragment</TD></TR>
<TR><TD><Em>flaB</Em> REV 3</TD><TD>CTC ATC TGT CAT TGT AGC ATC TTT TAT TTG</TD><TD>Isothermal amplification of <Em>Borrelia</Em> spp<Em>.</Em> <Em>flaB</Em> gene fragment</TD></TR>
<TR><TD>Ric Fw 1-1</TD><TD>TTA TAG TAG GTG ACG GTG TAT ATG CAA GAG ATG A</TD><TD>Isothermal amplification of <Em>Rickettsia</Em> spp<Em>.</Em> <Em>nuoG</Em> gene fragment</TD></TR>
<TR><TD>Ric Rv 1-1</TD><TD>AGC CCC TGC ATC TCC GTG ATG TCC TTG ATA</TD><TD>Isothermal amplification of <Em>Rickettsia</Em> spp<Em>.</Em> <Em>nuoG</Em> gene fragment</TD></TR>
<TR><TD>Ric Rv 1-2</TD><TD>AGC ACC TGA ATC CCC GTG ATG CCT TGA TA</TD><TD>Isothermal amplification of <Em>Rickettsia</Em> spp<Em>.</Em> <Em>nuoG</Em> gene fragment</TD></TR>
<TR><TD>Ric Fw 2-1</TD><TD>CAA ATG AAT AGA CCG CTA AGT TAT GTG GCT</TD><TD>Isothermal amplification of <Em>Rickettsia</Em> spp<Em>.</Em> <Em>virB6</Em> gene fragment</TD></TR>
<TR><TD>Ric Rv 2-1</TD><TD>GAA TCT ATA CCG TAT TTT CTC TTA ACC TCA</TD><TD>Isothermal amplification of <Em>Rickettsia</Em> spp<Em>.</Em> <Em>virB6</Em> gene fragment</TD></TR>
<TR><TD>Ric Fw 3-1</TD><TD>GAT AGT ACT TGG GAT TGA TCC GGC ACT TGG</TD><TD>Isothermal amplification of <Em>Rickettsia</Em> spp<Em>.</Em> <Em>ruvC</Em> gene fragment</TD></TR>
<TR><TD>Ric Rv 3-1</TD><TD>CGA TCA GCG ACA TCA TCG CCC CTC TAG CAT ATC C</TD><TD>Isothermal amplification of <Em>Rickettsia</Em> spp<Em>.</Em> <Em>ruvC</Em> gene fragment</TD></TR>
</TBody>
</Table>
</TableWrapper>
<TableWrapper title="qPCR Primers">
<Table>
<THead>
<TR><TH>Primer name</TH><TH>Sequence (5’ → 3’)</TH><TH>Purpose</TH></TR>
</THead>
<TBody>
<TR><TD>FL6 Fw <ScrollLink to={"reference-2"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[2]</ScrollLink></TD><TD>TTC AGG GTC TCA AGC GTC TTG GAC T</TD><TD>qPCR amplification of <Em>Borrelia burgdorferi</Em> <Em>sensu lato</Em> <Em>flaB</Em> gene fragment</TD></TR>
<TR><TD>FL7 <ScrollLink to={"reference-2"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[2]</ScrollLink></TD><TD>GCA TTT TCA ATT TTA GCA AGT GAT G</TD><TD>qPCR amplification of <Em>Borrelia burgdorferi sensu lato</Em> <Em>flaB</Em> gene fragment</TD></TR>
<TR><TD>RicF141 <ScrollLink to={"reference-3"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[3]</ScrollLink></TD><TD>TCG GTT CTC TTT CGG CAT TTT A</TD><TD>qPCR amplification of <Em>Rickettsia</Em> <Em>gltA</Em> gene fragment</TD></TR>
<TR><TD>RicR548 <ScrollLink to={"reference-3"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[3]</ScrollLink></TD><TD>GCA TAT TTA TCA CCG CTT CAT T</TD><TD>qPCR amplification of <Em>Rickettsia</Em> <Em>gltA</Em> gene fragment</TD></TR>
<TR><TD>F-TBE 1 <ScrollLink to={"reference-4"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[4]</ScrollLink></TD><TD>GGG CGG TTC TTG TTC TCC</TD><TD>RT-qPCR amplification of the 3’ non-coding region of the TBEV genome</TD></TR>
<TR><TD>R-TBE 1 <ScrollLink to={"reference-4"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[4]</ScrollLink></TD><TD>ACA CAT CAC CTC CTT GTC AGA CT</TD><TD>RT-qPCR amplification of the 3’ non-coding region of the TBEV genome</TD></TR>
</TBody>
</Table>
</TableWrapper>
</Accordion>
<H2>References</H2>
<OL>
<LI id="reference-1">W. Liu, H.-X. Liu, L. Zhang, X.-X. Hou, K.-L. Wan, and Q. Hao, “A Novel Isothermal Assay of Borrelia burgdorferi by Recombinase Polymerase Amplification with Lateral Flow Detection,” <Em>Int. J. Mol. Sci.</Em>, vol. 17, no. 8, p. 1250, Aug. 2016, doi: 10.3390/ijms17081250.</LI>
<LI id="reference-2">J. Stańczak <Em>et al.</Em>, “Prevalence of Borrelia burgdorferi sensu lato in Ixodes ricinus ticks (Acari, Ixodidae) in different Polish woodlands,” <Em>Ann. Agric. Environ. Med. AAEM</Em>, vol. 6, no. 2, pp. 127–132, 1999.</LI>
<LI id="reference-3">I. Goryacheva, A. Blekhman, B. Andrianov, and I. Zakharov, “Heritable bacterial endosymbionts in native and invasive populations of Harmonia axyridis,” <Em>Biol. Invasions</Em>, vol. 19, no. 2, pp. 493–502, Feb. 2017, doi: 10.1007/s10530-016-1298-8.</LI>
<LI id="reference-4">M. Schwaiger and P. Cassinotti, “Development of a quantitative real-time RT-PCR assay with internal control for the laboratory detection of tick borne encephalitis virus (TBEV) RNA,” <Em>J. Clin. Virol.</Em>, vol. 27, no. 2, pp. 136–145, July 2003, doi: 10.1016/S1386-6532(02)00168-3.</LI>
</OL>
  </Paper>
  </div>
  <Footer />
  </>

)}

export default Materials