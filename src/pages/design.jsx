import React from "react"
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import LottiePlayer from "../components/LottiePlayer";
import { design_1, design_3, design_2,design_cloning, tigr1, animation_streptavidin, animation_anti_dig, animation_control_line,
  design_rpa_1,design_rpa_2,design_rpa_3,design_rpa_4,design_rpa_5,design_rpa_6,
  header_design,
  design_rpa_final,
 } from "../static/images";
import ScrollReveal from "../components/ScrollReveal"
import RpaAnimation from "../components/rpaAnimation"

function Design() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Design" bg_img={header_design}/>
  <Paper showSideNav={true}>
      <H2 id="heading 0">Introduction</H2>
<P><Strong>Currently</Strong>, monitoring tick-borne diseases relies on methods that are <Strong>expensive</Strong>, <Strong>logistically intensive</Strong>, and <Strong>time-consuming</Strong>. The typical workflow involves collecting ticks in the wild, which is done by specially trained personnel, transporting the samples to a laboratory, homogenizing the samples, extracting DNA, and conducting PCR-based analysis. This process requires <Strong>specialized staff</Strong> with varying expertise and involves <Strong>multiple steps</Strong>, which <Strong>increases overall cost, complexity, and turnaround time</Strong> <ScrollLink to={"reference-1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[1]</ScrollLink>. </P>
<P>To develop a <Strong>more affordable</Strong> and <Strong>efficient</Strong> approach capable of yielding larger volumes of crucial <Strong>epidemiological data</Strong>, we propose a <Strong>Lateral flow assay (LFA) based pipeline.</Strong> Our method involves sample collection, homogenization in a tube with garnet beads, direct isothermal amplification of target DNA from the crude homogenate in a separate tube, and application of the sample to an LFA strip. This produces <Strong>a simple qualitative readout</Strong> (<Strong>Fig. 1</Strong>). By omitting DNA extraction and PCR, our tool is suitable for <Strong>field use</Strong>, eliminating the need to transport samples to a laboratory and substantially reducing the analysis cost.  </P>

<Figure src={design_1} alt="" caption="Overview of the proposed LFA based detection pipeline" figNumber={1} />
<P>Initially, our primary focus was on detecting <Em>Borrelia</Em> pathogens in <Em>Ixodes ricinus</Em>, as these are the causative agents of Lyme disease - a condition with a rapidly increasing incidence (15,254 cases in 2023, representing <Strong>a fivefold increase</Strong> compared to 2022) <ScrollLink to={"reference-2"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[2]</ScrollLink>. Importantly, the LFA-based test developed in this project is <Strong>inherently flexible</Strong> and can be <Strong>adapted</Strong> to detect various pathogens simply by changing the target sequence. During the IHP discussions, experts emphasized that other tick-borne diseases (TBDs) - such as rickettsiosis, anaplasmosis, neoehrlichiosis, and babesiosis - are <Strong>currently not monitored in Lithuania</Strong>. Considering this gap, <Em><Strong>Rickettsia</Strong></Em> pathogens were selected instead of <Em>Borrelia</Em>, as their <Strong>prevalence remains insufficiently studied</Strong> in the country. Furthermore, it was agreed that detection at both <Strong>the genus</Strong> and <Strong>species levels</Strong> would provide significant additional value. To enable genus-wide detection of <Em>Borrelia</Em> and species-level differentiation of <Em>Rickettsia</Em>, we next performed a bioinformatic analysis to identify conserved and variable genomic regions suitable for primer design.</P>
<H2 id="heading 1">Bioinformatic Analysis</H2>
<P>The primary objective of this bioinformatics analysis was to develop a workflow for identifying unique genetic markers that can distinguish tick-borne pathogen species using the <Strong>TIGR-Tas system</Strong>. This approach centers on the precise recognition of an <Strong>18-nucleotide target sequence</Strong>. The primary focus was to identify unique target sites within the genomes of two pathogen genera, <Em>Borrelia</Em> and <Em>Rickettsia</Em>, that could be amplified by primers binding approximately 50 bp upstream or downstream of the target site. The complete bioinformatic pipeline, from genome alignment through to validated <Strong>primer-target pairs</Strong>, is illustrated in <Strong>Fig. 2.</Strong>  </P>
<Figure src={design_2} figNumber={2} caption="Complete bioinformatic workflow including both <Em>Borrelia</Em> and <Em>Rickettsia</Em> analysis" />
<P>The general methodology was based on a <Strong>comparative genomics approach</Strong>, starting with the alignment of whole-genome sequences from both genera. The subsequent  analysis was divided into two distinct strategies, each targeting specific diagnostic goals:</P>
<OL>
<LI><Strong>Broad-Range Detection (<Em>Borrelia</Em>):</Strong> For <Em>Borrelia</Em>, the aim was to develop a broad-range assay that requires the identification of an 18-nucleotide target site that is 100% conserved across all analyzed species.  </LI>
<LI><Strong>Species Differentiation (<Em>Rickettsia</Em>):</Strong> For Rickettsia, the objective was to differentiate species, focusing on identifying variable target sites with a maximum of 70% conservation, a threshold deemed to be sufficient based on literature analysis <ScrollLink to={"reference-11"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[11]</ScrollLink> <ScrollLink to={"reference-12"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[12]</ScrollLink>.</LI>
</OL>
<P>After suitable target sites were identified in each workflow, primers for Recombinase Polymerase Amplification <Strong>(RPA)</Strong> were designed to flank the selected regions.</P>
<H2 id="heading 2">Recombinase Polymerase Amplification</H2>
<P>To establish a rapid, precise, and reliable monitoring platform, our first step was to determine the most suitable isothermal DNA amplification method. Considering the need for use in resource-limited and field-based settings, the chosen method required combining high specificity with <Strong>operational simplicity</Strong>. It was also essential to minimize user-dependent steps to reduce the risk of errors and false positives. </P>
<P>When selecting an appropriate isothermal DNA amplification method, we prioritized parameters such as specificity, reaction temperature, reaction time, and the number of required primers. Based on these criteria, we evaluated and examined the following amplification strategies: loop-mediated isothermal amplification (<Strong>LAMP</Strong>), recombinase polymerase amplification (<Strong>RPA</Strong>), strand displacement amplification (<Strong>SDA</Strong>), helicase-dependent amplification (<Strong>HDA</Strong>), and multiple displacement amplification (<Strong>MDA</Strong>) <ScrollLink to={"reference-3"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[3]</ScrollLink>.</P>
<P>Through our comprehensive analysis, we identified limitations in LAMP, SDA, HDA, and MDA, specifically issues with reaction temperature ranges, prolonged reaction times, insufficient specificity, and the requirement of multiplex sets of primers. In contrast, RPA met all of our requirements, leading us to select RPA  as the isothermal DNA amplification method for our project <ScrollLink to={"reference-4"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[4]</ScrollLink>.</P>
<Figure src={design_rpa_final} figNumber={3} caption="Schematic overview of the recombinase polymerase amplification (RPA) reaction."></Figure>
<P>RPA operates at a constant low temperature (~37-42 °C), eliminating the need for repeated heating and cooling steps required by PCR. This feature makes RPA particularly suitable for field diagnostics where laboratory infrastructure is unavailable. The amplification process relies on three main enzymatic activities <ScrollLink to={"reference-4"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[4]</ScrollLink>:</P>
<UL>
<LI><Strong>Recombinase proteins</Strong> form complexes with primers and search for homologous target sites within double-stranded DNA.  </LI>
<LI><Strong>Single-stranded binding (SSB) proteins</Strong> stabilize the displaced strand after primer invasion.  </LI>
<LI><Strong>Strand-displacing polymerase</Strong> then extends the primer, generating new copies of the target sequence without requiring thermal denaturation.</LI>
</UL>
<P>This mechanism enables <Strong>rapid and exponential amplification,</Strong> often producing detectable amounts of target DNA within 20 minutes, even from only a small starting template. RPA offers several key advantages for <Strong>our LFA</Strong> <ScrollLink to={"reference-4"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[4]</ScrollLink>:</P>
<UL>
<LI><Strong>Field-compatibility</Strong>: Low-temperature incubation enables use with simple heating devices or body heat, facilitating easy field deployment.  </LI>
<LI><Strong>Speed</Strong>: Both amplification and detection are achievable in under 30 minutes.  </LI>
<LI><Strong>Sensitivity and specificity</Strong>: RPA detects very low amounts of target DNA concentrations (in the femtomolar range) and allows for the design of specific primers/probes to differentiate pathogens.  </LI>
<LI><Strong>Integration with lateral-flow assays</Strong>: Labeled primers or probes (e.g., biotin- or FAM-modified) produce products compatible with downstream lateral-flow visualization.</LI>
</UL>
<P>By combining RPA with lateral-flow detection, our system provides a portable, rapid, and sensitive diagnostic platform for detecting tick-borne pathogens, eliminating the need for laboratory equipment <ScrollLink to={"reference-4"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[4]</ScrollLink>.</P>
<H2 id="heading 3">TIGR-Tas </H2>
<P>A newly identified family of <Strong>RNA-guided, DNA-targeting systems</Strong>, distinct from CRISPR, has been discovered in <Strong>bacteriophages, archaeal viruses, and parasitic bacteria</Strong>. These systems, known as <Strong>tandem interspaced guide RNA (TIGR)-TIGR-associated systems (Tas)</Strong>, represent an alternative mechanism of RNA-guided nucleic acid recognition.</P>
<P>RNA-guided systems rely on <Strong>sequence complementarity between guide RNAs and their targets</Strong> to identify genetic elements. While CRISPR systems serve as the best-known examples of this principle and have been widely adapted for genome editing and detection, TIGR-Tas systems exhibit distinct features. <Strong>Tas proteins are generally smaller than Cas effectors</Strong> and operate in a <Strong>PAM-independent</Strong> manner, allowing <Strong>more flexible target recognition</Strong> and <Strong>facilitated delivery to sites of interest</Strong>.</P>
<P>TIGR systems are characterized by <Strong>nucleolar protein (Nop) domains</Strong>, markers of the eukaryotic box C/D small nucleolar ribonucleoprotein family. In these loci, Nop-domain proteins are encoded next to <Strong>arrays of dual-spacer guide sequences</Strong> organized in <Strong>dual-repeat or stem-loop structures</Strong>, repeated multiple times. These arrays are transcribed and processed (<Strong>Fig. 4 A</Strong>) into <Strong>short guide RNAs (tigRNAs)</Strong>, which direct <Strong>TIGR-associated proteins</Strong> to bind both DNA strands without PAM constraints (<Strong>Fig. 4 B</Strong>).</P>
<Figure src={design_3} alt="Schematic representation of TIGRNA-target DNA hybridization. The TIGRNA molecule contains two spacer regions that hybridize to complementary sequences on opposite DNA strands, enabling DNA recognition. In addition, the TIGRNA includes loop and edge repeat regions that mediate binding to the Tas effector protein, with the edge repeat being cleaved into two segments during TIGRNA maturation" caption="<b>A</b> - TIGRNA array transcription and processing. <b>B</b> - Schematic representation of TIGRNA-target DNA hybridization. The TIGRNA molecule contains two spacer regions that hybridize to complementary sequences on opposite DNA strands, enabling DNA recognition. In addition, the TIGRNA includes loop and edge repeat regions that mediate binding to the Tas effector protein, with the edge repeat being cleaved into two segments during TIGRNA maturation" figNumber={4} />
<P>The <Strong>effector proteins</Strong> of TIGR systems are structurally diverse, some possessing only core Nop domains (TasA proteins) and others combining it with <Strong>accessory</Strong> <Strong>HNH or RuvC nuclease motifs</Strong> (TasH and TasR proteins, respectively). Their modular organization suggests functional diversity, potentially encompassing <Strong>RNA-guided DNA cleavage</Strong> and <Strong>gene regulation</Strong> <ScrollLink to={"reference-5"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[5]</ScrollLink><ScrollLink to={"reference-6"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[6]</ScrollLink>.</P>
<H2 id="heading 4">Cloning </H2>
<P>For assembling our Tas protein expression constructs, we followed the iGEM Type IIS standard, which is based on modularity and enables hierarchical assembly of constructs of theoretically unlimited length. To incorporate additional genetic elements required for our final expression construct (Lvl1), we used an <Link href="https://docs.google.com/document/d/1AGktWgKOa8muK_qF8nNmS7r1IquKgKPZy6E_SiTU2aY/edit?tab=t.0">expanded assembly scheme</Link>.</P>
<P>All Tas protein coding sequences (CDS), purification tags, and TIGRNA arrays utilized in our project were first cloned into the Sap1-J04450 vector from the iGEM Distribution Kit to generate MoClo-compatible storage (Lvl0) parts. This approach ensures reproducibility and future accessibility for other iGEM teams. The assembled Lvl0 parts were then used in a Golden Gate (GG) Assembly to produce TIGR-Tas RNP expression units in the final pET-28b(+) destination vector (Lvl1) (<Strong>Fig. 4</Strong>).</P>
<Figure src={design_cloning} alt="Expression vector assembly scheme" caption="Expression vector assembly scheme" figNumber={4} />
<P>Initially, we intended to use a Strep-tag for purification and detection in our LFA. However, further research showed that most LFA-based detection systems rely on immobilized streptavidin and require biotin-tagged proteins for signal generation. To address this, we incorporated a Connectase tag (CntTag) between the Tas protein and the TwinsStrepII_His-tag. The Connectase enzyme mediates site-specific protein linkage through its peptide recognition motif, enabling efficient biotin tagging of the Tas protein <ScrollLink to={"reference-7"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[7]</ScrollLink><ScrollLink to={"reference-8"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[8]</ScrollLink>.</P>
<H2 id="heading 5">Lateral Flow Assay</H2>
<P>To produce a simple and easily interpretable readout signal, all components were integrated into a single <Strong>LFA</Strong> platform. Owing to its high sensitivity, specificity, and operational simplicity, this system enables the rapid detection of nucleic acids under non-laboratory conditions <ScrollLink to={"reference-9"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[9]</ScrollLink>.</P>
<P>In this design, <Strong>biotin-labeled Tas RNP complexes</Strong> specifically recognize and bind the target DNA sequence, which is pre-amplified using <Strong>RPA</Strong>. During amplification, <Strong>Fluorescein amidite (FAM)</Strong> is incorporated via a labeled primer.</P>
<P>After incubation, the resulting <Strong>FAM-biotin-labeled RNP-target complex</Strong> migrates along the test strip membrane. The <Strong>streptavidin-coated test line</Strong> captures the biotin-labeled complexes, while the <Strong>FAM tag</Strong> binds with <Strong>gold nanoparticles (AuNPs)</Strong> conjugated to anti-FAM antibodies, generating a visible colorimetric signal. In the absence of the target sequence, the labeled RNP complex is not formed, and no signal is observed.</P>
<ScrollReveal direction="up" distance={50} duration={800}>
<LottiePlayer
  animationUrl={animation_streptavidin}
  loop={false}
  autoplay={false}
  playOnVisible={true}
  className="w-full"
/>
</ScrollReveal>
<P>The test strip also includes a <Strong>Lysis Control Line</Strong>. The lysis control operates on the same principle as the detection line. To verify successful tick maceration, RPA amplifies a genomic tick DNA target using FAM-labeled primers as well. The resulting RNP complex, formed between the <Strong>digoxigenin labeled Tas protein</Strong>, genomic DNA (gDNA) targeting TIGRNA, and gDNA amplicon, binds to <Strong>anti-digoxigenin (anti-Dig) antibodies</Strong> and FAM labeled target captures AuNPs.</P>
<ScrollReveal direction="up" distance={50} duration={800}>
<LottiePlayer
  animationUrl={animation_anti_dig}
  loop={false}
  autoplay={false}
  playOnVisible={true}
  className="w-full"
/>
</ScrollReveal>

<P>Finally, the <Strong>Flow Control Line</Strong> captures all unbound AuNPs via immobilized <Strong>anti-goat antibodies</Strong> <ScrollLink to={"reference-10"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[10]</ScrollLink>. The simplicity of result interpretation and the straightforward workflow make this LFA platform a promising tool for <Strong>rapid, field-deployable nucleic acid detection</Strong>.</P>
<LottiePlayer
  animationUrl={animation_control_line}
  loop={false}
  autoplay={true}
  playOnVisible={true}
  className="w-full"
/>
<H2 id="heading 6">Reference</H2>
<OL>
<LI id="reference-1">S. Bhatia and G. Baersch, “A simple, effective and inexpensive method to isolate the nucleic acid (DNA/RNA) from a single tick for molecular detection of various pathogens,” Eur Res J, vol. 10, no. 1, pp. 1-7, Jan. 2024, doi: 10.18621/eurj 1315058.</LI>
<LI id="reference-2">L. Karaliūtė, “Sharp spike in Lyme disease cases reported in Lithuania as tick season extends to winter,” lrt.lt. Accessed: Oct. 06, 2025.</LI>
<LI id="reference-3">S. Kundu, R. Varshney, and S. Sulabh, “Exploration of isothermal nucleic acid amplification techniques in the biomedical field,” <Em>Gene and Genome Editing</Em>, vol. 7, p. 100032, June 2024, doi: 10.1016/j.ggedit.2024.100032.</LI>
<LI id="reference-4">M. Tan, C. Liao, L. Liang, X. Yi, Z. Zhou, and G. Wei, “Recent advances in recombinase polymerase amplification: Principle, advantages, disadvantages and applications,” <Em>Front. Cell. Infect. Microbiol.</Em>, vol. 12, p. 1019071, Nov. 2022, doi: 10.3389/fcimb.2022.1019071.</LI>
<LI id="reference-5">D. M. Ruden, “TIGR-Tas and the Expanding Universe of RNA-Guided Genome Editing Systems: A New Era Beyond CRISPR-Cas,” July 04, 2025, <Em>Biology and Life Sciences</Em>. doi: 10.20944/preprints202507.0440.v1.</LI>
<LI id="reference-6">G. Faure <Em>et al.</Em>, “TIGR-Tas: A family of modular RNA-guided DNA-targeting systems in prokaryotes and their viruses,” <Em>Science</Em>, vol. 388, no. 6746, p. eadv9789, May 2025, doi: 10.1126/science.adv9789.</LI>
<LI id="reference-7">A. C. D. Fuchs, M. Ammelburg, J. Martin, R. A. Schmitz, M. D. Hartmann, and A. N. Lupas, “Archaeal Connectase is a specific and efficient protein ligase related to proteasome β subunits,” Proc. Natl. Acad. Sci. U.S.A., vol. 118, no. 11, p. e2017871118, Mar. 2021, doi: 10.1073/pnas.2017871118.</LI>
<LI id="reference-8">A. C. Fuchs, “Enzymatic protein fusions with 100% product yield,” Feb. 27, 2025. doi: 10.7554/eLife.102765.2.</LI>
<LI id="reference-9">W. Liu, H.-X. Liu, L. Zhang, X.-X. Hou, K.-L. Wan, and Q. Hao, “A Novel Isothermal Assay of Borrelia burgdorferi by Recombinase Polymerase Amplification with Lateral Flow Detection,” IJMS, vol. 17, no. 8, p. 1250, Aug. 2016, doi: 10.3390/ijms17081250.</LI>
<LI id="reference-10">“HybriDetect 2T - Universal Lateral Flow Assay Kit Instruction Manual”, Milenia Biotec GmbH, Giessen, Germany, 2023. <Link href=". Available: https://www.milenia-biotec.comhttps://www.milenia-biotec.com">Online</Link></LI>
<LI id="reference-11"> Auch, A. F., Von Jan, M., Klenk, H., & Göker, M. (2010). Digital DNA-DNA hybridization for microbial species delineation by means of genome-to-genome sequence comparison. Standards in Genomic Sciences, 2(1), 117–134. https://doi.org/10.4056/sigs.531120 </LI>

<LI id="reference-12">Hackmann, T. (2025). Setting new boundaries of 16S rRNA gene identity for prokaryotic taxonomy. bioRxiv (Cold Spring Harbor Laboratory). https://doi.org/10.1101/2025.02.04.636517</LI>

</OL>

  </Paper>
  </div>
  <Footer />
  </>

)}

export default Design