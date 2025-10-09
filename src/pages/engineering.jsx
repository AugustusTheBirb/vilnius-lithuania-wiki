import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import {Link as ScrollLink} from 'react-scroll'
import { H2, H3, H4, P, Strong, Em, Link, UL, OL, LI, TableWrapper, Table, THead, TBody, TR, TH, TD, Figure } from "../components/restyledHTML";
import { engi_build, engi_build_test, engi_design, engi_learn, engi_test, engi_design_build,
  cnt_tagged, engi_clean_conn_fluor_full, engi_clean_conn_tas_full, engi_cycle_persidengimas, engi_petri_leksteles, engi_restreaking, header_engineering } from "../static/images";
import { useEffect } from 'react';
import { useLocation } from '@reach/router';

const cycleImages = {
  build: engi_build,
  build_test: engi_build_test,
  design: engi_design,
  learn: engi_learn,
  test: engi_test,
  design_build: engi_design_build
};

function CyclePart({ cycle, children, ...props }) {
  const cycleImage = cycleImages[cycle];

  return (
    <div className="flex items-center -gap-3">
      {cycleImage && (
        <div className="py-2 flex-shrink-0">
          <img src={cycleImage} alt={cycle} className="w-16 object-contain" />
        </div>
      )}
      {children}
    </div>
  );
}

function Engineering() {
    const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Engineering" bg_img={header_engineering}/>
  <Paper showSideNav={true}>
      <img src={engi_cycle_persidengimas} alt={"alt"} className="w-full mx-auto" />
        <P>While iterative development between successive project versions is essential, the <Strong>IXPOSE</Strong> project pursued <Strong>multiple objectives concurrently</Strong>, resulting in overlapping and interdependent workflows. This approach produced a <Strong>network of interconnected engineering cycles</Strong>, wherein the <Em>Learn</Em> phase of one cycle informed the <Em>Design</Em> phase of another, or the <Em>Build</Em> phase of one directly transitioned into the <Em>Test</Em> phase of the next. Such cross-linked iteration enabled continuous refinement and integration across different project components, enhancing overall system coherence and efficiency.</P>
        <H2 id="heading 0">Recombinase Polymerase Amplification (RPA)</H2>
        <H3 id="subheading 0">1st iteration</H3>
        <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>In the initial step in developing our RPA-based detection assay for <Em>Borrelia</Em> pathogens, we designed <Strong>twenty-seven primer pairs</Strong> (see <Link href="?tab=t.gd15wiq1d8np">Results</Link>). Primer design was conducted through a comparative analysis of 15 genomes from four different <Em>Borrelia</Em> species, enabling the identification of conserved target regions suitable for amplification. </P>
        <P>Three genetic loci were selected based on the most conserved regions:</P>
        <UL>
        <LI><Strong>Elongation factor Tu gene (<Em>tuf</Em>)</Strong>: One primer pair targeting a single sequence.  </LI>
        <LI><Strong>Flagellar basal-body rod protein gene (<Em>flgG</Em>)</Strong>: Twenty-two primer pairs designed against four slightly different target sequence variants.  </LI>
        <LI><Strong>30S ribosomal protein S13 gene (<Em>rpsM</Em>)</Strong>: Four primer pairs targeting one sequence.</LI>
        </UL>
        <CyclePart cycle="build_test"><H4>Build and test</H4></CyclePart>
        <P>First, we performed RPA reactions according to the manufacturer's protocol. However, <Strong>no detectable amplification was obtained</Strong> for any of the primer pairs tested. To resolve this, we tried to optimize the reaction conditions and evaluated each primer pair under different RPA settings:</P>
        <TableWrapper>
        <Table>
        <THead>
        <TR><TH>Tested parameter</TH><TH>Variants tested</TH><TH>Outcome</TH></TR>
        </THead>
        <TBody>
        <TR><TD><Strong>Plasmid concentration (pAll_targets)</Strong></TD><TD>Adjusted concentrations</TD><TD>No amplification</TD></TR>
        <TR><TD><Strong>Bst polymerase concentration</Strong></TD><TD>0.15 U/μL vs. 0.075 U/μL</TD><TD>No amplification</TD></TR>
        <TR><TD><Strong>Reaction temperature</Strong></TD><TD>35 °C vs. 42 °C</TD><TD>No amplification</TD></TR>
        <TR><TD><Strong>Template type</Strong></TD><TD>Circular plasmid vs. linearized plasmid</TD><TD>No amplification</TD></TR>
        </TBody>
        </Table>
        </TableWrapper>
        <P>Unfortunately, despite testing a wide range of reaction conditions, no amplification could be obtained.</P>
        <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>Although amplification was not achieved, these results were still valuable. They demonstrated both the challenges of designing efficient primers and the importance of iterative optimization. RPA is highly sensitive to primer characteristics such as length, GC content, and secondary structures, which may have contributed to the limitations of this initial design <ScrollLink to={"reference-1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[1]</ScrollLink>.</P>
        <H3 id="subheading 1">2nd iteration</H3>
         <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>After the first iteration, we adopted <Strong>a modified primer design strategy</Strong>. The second <Em>Borrelia</Em> workflow, based on the <Strong>PrimedRPA tool</Strong>, reversed our earlier approach by <Strong>first identifying optimal primers in conserved regions</Strong> and then <Strong>selecting adjacent short target sequences.</Strong></P>
        <P>For this round, a single genetic locus was selected:</P>
        <UL>
        <LI>Flagellin B gene (<Strong><Em>flaB</Em></Strong>): Nine primer pairs were designed to amplify one conserved target sequence shared across four <Em>Borrelia</Em> species (see <Link href="?tab=t.gd15wiq1d8np">Results</Link>).</LI>
        </UL>
        <P>The <Em>flaB</Em> locus was chosen because it is widely used as a molecular marker and as a target for qPCR primer design in <Em>Borrelia</Em> studies, making it a promising candidate for improved RPA performance <ScrollLink to={"reference-2"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[2]</ScrollLink>.</P>
        <CyclePart cycle="build_test"><H4>Build and test</H4></CyclePart>
        <P>Nine primer pairs were synthesized and experimentally tested using synthetic templates from four <Em>Borrelia</Em> species commonly found in Europe (see <Link href="/safety" >Safety</Link>):</P>
        <UL>
        <LI><Em>Borrelia bavariensis</Em></LI>
        <LI><Em>Borrelia garinii</Em></LI>
        <LI><Em>Borrelia burgdorferi</Em></LI>
        <LI><Em>Borrelia afzelii</Em></LI>
        </UL>
        <P>RPA reactions were performed under conditions similar to those in the first iteration, with a notable modification: the reaction incubation time was extended from the manufacturer's recommended 20 minutes to 60 minutes. This adjustment resulted in successful amplification, marking the first positive outcome across all tested iterations. However, non-specific products were also observed. As a result, a 40-minute incubation time was selected for subsequent experiments.</P>
           <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>This round of testing demonstrated that extending the reaction time can compensate for initial amplification inefficiencies in RPA assays. It also confirmed that the <Em>flaB</Em> locus is a suitable target for <Em>Borrelia</Em> detection, thereby validating the <Em>PrimedRPA</Em>-based design strategy.</P>
        <H3 id="subheading 2">3rd iteration</H3>
           <CyclePart cycle="design"><H4>Design</H4></CyclePart>

        <P>Following <Link href="/human-practices">IHP consultations</Link> with enthomologists and infectologists, <Em>Rickettsia</Em> pathogens were selected instead of <Em>Borrelia</Em>, as their prevalence and diversity remain insufficiently studied in Lithuania. Experts also emphasized that <Strong>species-level</Strong> differentiation would provide significant additional value for epidemiological monitoring. Consequently, the objective shifted f<Strong>rom universal detection to species differentiation</Strong>, focusing on identifying variable target sites with up to 70% sequence conservation between species. Four <Em>Rickettsia</Em> species commonly found in Lithuania were selected: <Em>R. slovaca</Em>, <Em>R. japonica</Em>, <Em>R. helvetica</Em>, and <Em>R. monacensis</Em></P>
        <P>Three genetic loci were chosen based on primer conservancy and species-specific target differences: </P>
        <UL>
        <LI><Strong>NADH dehydrogenase subunit G gene (<Em>nuoG</Em>)</Strong>: Two primer pairs targeting a single, slightly variable target sequence among the four species.  </LI>
        <LI><Strong>Type IV secretion system protein VirB6 gene (<Em>virB6</Em>)</Strong>: One primer pair targeting a variable region in all four species.  </LI>
        <LI><Strong>Holliday junction resolvase RuvC gene (<Em>ruvC</Em>)</Strong>: One primer pair targeting a single, slightly variable target sequence among the four species.</LI>
        </UL>
        <P>In total, <Strong>12 template sequences</Strong> (four species × three loci), each containing species-specific target sequence variations for differentiation, were tested.</P>
           <CyclePart cycle="build_test"><H4>Build and test</H4></CyclePart>
        <P>RPA reactions were performed using all 12 templates and primer pair combinations (for primer pairs, see <Link href="?tab=t.gd15wiq1d8np">Results</Link>). The amplification success varied between loci, showing that not all variable regions perform equally in RPA.</P>
           <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>This iteration highlighted that certain loci, such as nuoG, are more compatible with RPA than others. The differences in amplification efficiency underscored the need to <Strong>evaluate multiple targets</Strong> in parallel when designing primers for species-specific detection.</P>
        <H3 id="subheading 3">4th iteration</H3>
           <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>Following the previous iterations, this round focused on evaluating RPA reaction performance in a <Strong>realistic sample environment</Strong>. The goal was to determine whether amplification could be achieved using <Strong>tick genomic DNA (gDNA)</Strong> as the background. The <Em>Rickettsia slovaca</Em> species-specific target (<Em>Rickettsia_slovaca_target_1</Em>) was selected for testing due to its confirmed specificity in prior BLASTN analysis and successful amplification in earlier assays.</P>
           <CyclePart cycle="build_test"><H4>Build and test</H4></CyclePart>
        <P>RPA reactions were next tested using purified tick gDNA received from partners at the VU LSC Institute of Biosciences. This gDNA was spiked with <Em>Rickettsia_slovaca_target_1.</Em> The initial reactions did not yield detectable amplification, and to improve reaction efficiency, <Strong>betaine</Strong> was tested as an additive. Betaine is known to enhance DNA amplification by reducing secondary structure formation in GC-rich regions and stabilizing DNA strand separation, which can facilitate polymerase activity <ScrollLink to={"reference-3"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[3]</ScrollLink>. RPA reactions were performed using several betaine concentrations; however, amplification was not observed in any of the tested conditions.</P>
        <P>Based on previous successful results obtained with identical primer-template combinations (3rd iteration), <Strong>reagent instability</Strong> was suspected as the main cause of failure. To address this, we decided to repeat the same reaction using a new commercial RPA kit in order to verify whether reagent degradation was responsible for the observed failures.</P>
           <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>This iteration demonstrated that <Strong>reagent stability</Strong> is crucial for consistent RPA performance. The results suggested that the commercial RPA kit reagents likely lost activity after repeated use, which could explain previous variability in amplification results.</P>
        <P>Although <Strong>betaine</Strong> is reported to enhance DNA amplification, it did not appear to improve RPA efficiency with tick gDNA under our experimental conditions.</P>
        <H2 id="heading 1">Protein Production (TwinStrepII_Sumo_TaTasR)</H2>
        <H3 id="subheading 4">1st iteration</H3>
           <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>Given that lateral flow assay (LFA) test lines are coated with streptavidin, we initially sought to evaluate <Strong>whether TaTasR ribonucleoprotein (RNP) complexes bearing a TwinStrepII_His purification tag could be used directly for signal generation</Strong>. The TwinStrepII peptide exhibits affinity for streptavidin, and therefore, if sufficient binding to the test line could be achieved, this approach would considerably simplify the assay workflow by eliminating the need for additional biotinylation of the protein.</P>
        <CyclePart cycle="build_test"><H4>Build and Test</H4></CyclePart>
        <P>To assess this simplified design, we first aimed to produce active Tas RNP complexes. Both TaTasR catalytically active and inactive (dTaTasR) variants were expressed from plasmids pMIIS793_nB and pMIIS793_11_nB, respectively. These constructs, coding for TwinStrepII_Sumo_TaTasR and TwinStrepII_Sumo_dTaTasR (hereafter refered to simply as TaTasR and dTaTasR) were assembled by performing site-directed mutagenesis of the vector pMIIS793, kindly provided by Max Wilkinson (Zhang Lab, MIT). For <Em>in vivo</Em> RNP assembly, pMIIS793_nB or pMIIS793_11_nB was co-transformed with pMIIS794, which encodes the TIGRNA1x3 array, into <Em>E. coli</Em> BL21(DE3) cells. Cultures were incubated at 37 °C until reaching an optical density at 600 nm (OD₆₀₀) of 0.6, then induced with 0.5 mM isopropyl-β-D-1-thiogalactopyranoside (IPTG) and grown at 16 °C for 18 hours. Protein expression was analyzed by SDS-PAGE, while TIGRNA expression and processing were examined by urea-PAGE.</P>
           <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>Although both the TaTasR protein and TIGRNA1x3 transcript were <Strong>successfully expressed</Strong>, and the latter was correctly processed into mature 36-nucleotide TIGRNA1x1 species, the overall <Strong>yield of TaTasR protein was insufficient for downstream applications</Strong>.</P>
        <H3 id="subheading 5">2nd iteration</H3>
           <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>To achieve <Strong>higher yields of TaTasR and dTaTasR RNP complexes</Strong>, we next sought to <Strong>optimize their expression conditions</Strong> prior to purification. The optimization strategy involved systematically varying growth temperature, IPTG concentration, OD₆₀₀ at induction, and post-induction incubation time.</P>
        <CyclePart cycle="build_test"><H4>Build and Test</H4></CyclePart>
        <P>To identify the optimal conditions for RNP expression, <Em>E. coli</Em> cultures were grown in terrific broth (TB) medium at either 37 °C or 16 °C and induced with varying IPTG concentrations (0.1 mM, 0.5 mM, and 1 mM) at OD₆₀₀ values of 0.6 or 0.8. Samples were collected at 0 h, 1 h, 2 h, 3 h, and 18 h post-induction to evaluate temporal expression dynamics. Protein expression levels were assessed by SDS-PAGE, while TIGRNA expression and processing were analyzed using urea-PAGE.</P>
           <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>The <Strong>highest protein yields</Strong> for both TaTasR and dTaTasR RNPs were obtained when cultures were induced at an <Strong>OD₆₀₀ of 0.8</Strong> and incubated for <Strong>18 hours at 16 °C</Strong>. Increasing the <Strong>IPTG</Strong> concentration from 0.1 mM to <Strong>0.5 mM</Strong> improved protein yield, whereas further increases to 1 mM did not result in additional enhancement.</P>
        <H3 id="subheading 6">3rd iteration</H3>
           <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>Following the identification of optimal expression conditions, the <Strong>next objective was to purify TaTasR and dTaTasR RNP complexes</Strong> using streptavidin affinity chromatography and to <Strong>assess the catalytic activity of TaTasR</Strong>. This verification step aimed to confirm the production of a functionally active RNP capable of recognizing and cleaving its target DNA sequence.</P>
        <CyclePart cycle="build"><H4>Build</H4></CyclePart>
        <P>TaTasR and dTaTasR RNPs were expressed in <Em>E. coli</Em> BL21(DE3) under the optimized conditions and subsequently purified using streptavidin affinity chromatography. The <Strong>purification process yielded proteins with purities of approximately 64% for TaTasR and 40% for dTaTasR</Strong>, as determined by densitometric analysis of SDS-PAGE gels.</P>
        <CyclePart cycle="test"><H4>Test</H4></CyclePart>
        <P>To evaluate the catalytic activity of TaTasR, the purified RNP was incubated with a 60 bp double-stranded DNA (dsDNA) substrate containing the TIGRNA1 protospacer sequence, which was fluorescently labeled for detection. The dTaTasR RNP served as a negative control. After one hour of incubation at 37 °C, <Strong>no detectable DNA cleavage activity was observed</Strong> for either sample.</P>
           <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>The absence of observable DNA cleavage activity suggested that the <Strong>TaTasR RNP may have been unable to effectively bind the target DNA</Strong>. However, an <Strong>alternative hypothesis</Strong> was considered-that the <Strong>significant impurities detected in the purified RNP preparations arose from endogenous <Em>E. coli</Em> proteins nonspecifically associated with DNA fragments, which may have co-purified</Strong> through unintended interactions with the Tas RNP complexes. </P>
        <H3 id="subheading 7">4th iteration</H3>
        <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>It was next decided to purify the TaTasR apoprotein, which lacks bound TIGRNA and is therefore expected to be incapable of binding DNA on its own. If the hypothesis that the impurities observed during RNP purification originated from <Em>E. coli</Em> proteins co-purifying via shared DNA interactions were correct, purification of the apoprotein should yield a cleaner preparation. Moreover, obtaining purified TaTasR apoprotein would allow <Em>in vitro</Em> loading with synthetic TIGRNA1, providing a controlled alternative to potentially inefficient intracellular RNP complex formation and offering a means to generate active RNPs under defined conditions.</P>
        <CyclePart cycle="build"><H4>Build</H4></CyclePart>
        <P>TaTasR apoprotein was expressed and purified under the same conditions previously established for RNP purification. However, despite the absence of TIGRNA, a high level of nonspecific protein background persisted in the purified samples, indicating that the source of contamination was not eliminated by removing nucleic acid binding during expression.</P>
        <CyclePart cycle="test"><H4>Test</H4></CyclePart>
        <P>To assess catalytic activity, the purified TaTasR apoprotein was reconstituted <Em>in vitro</Em> by incubation with synthetic TIGRNA1, followed by addition of a double-stranded DNA substrate containing the TIGRNA1-complementary protospacer sequence used in prior assays. In contrast to the <Em>in vivo</Em>-assembled RNPs, the in vitro-reconstituted complex successfully cleaved the target DNA after 1 hour of incubation at 37 °C, confirming that the purified TaTasR protein was catalytically active upon proper RNA loading.</P>
        <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>The persistence of contaminating proteins in the purified TaTasR apoprotein preparation ruled out DNA co-purification as the primary source of impurities, suggesting that these contaminants originated from nonspecific interactions unrelated to DNA binding. Nonetheless, <Em>in vitro</Em> assembly of TaTasR with synthetic TIGRNA1 proved to be a reliable and efficient strategy for generating catalytically active RNP complexes, providing a viable alternative to intracellular RNP formation.</P>
        <H3 id="subheading 8">5th iteration</H3>
           <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>Although the purified TaTasR apoprotein preparation contained a considerable level of contaminating proteins, <Em>in vitro</Em> reconstitution of the RNP complex with synthetic TIGRNA1 resulted in detectable DNA cleavage activity. This confirmed the DNA-binding competence of the <Em>in vitro</Em>-assembled RNP. Consequently, this reconstitution strategy was selected for testing of our LFA design.</P>
        <CyclePart cycle="build"><H4>Build </H4></CyclePart>
        <P>TaTasR RNP complexes were reconstituted <Em>in vitro</Em> by incubating the purified apoprotein with synthetic TIGRNA1, followed by exposure to a fluorescein amidite (FAM)-labeled double-stranded DNA substrate containing a protospacer sequence complementary to TIGRNA1. The incubation was carried out at room temperature for 30 minutes to allow RNP formation and target binding.</P>
        <H2 id="heading 2">LFA (TwinStrepII Tag)</H2>
        <H3 id="subheading 9">1st iteration</H3>
        <P>The first five iterations of the <Strong><Em>Protein Production</Em></Strong> engineering cycle enabled the successful generation of an active TaTasR RNP complex capable of binding its target DNA. This functional RNP served as the foundation for testing in the <Strong><Em>Test</Em></Strong> phase of the first iteration of the <Strong><Em>Lateral Flow Assay</Em></Strong> engineering cycle, thereby exemplifying our envisioned modular workflow in which successive engineering cycles build upon and inform one another.</P>
           <CyclePart cycle="test"><H4>Test</H4></CyclePart>
        <P>Following the incubation of <Em>in vitro</Em>-reconstituted TaTasR RNP complexes with FAM-labeled target DNA, as described in the <Strong><Em>Build</Em></Strong> stage of the fifth <Strong><Em>Protein Production</Em></Strong> iteration, 4 μL of each reaction mixture was applied to HybriDetect 2T dipsticks (Milenia Biotec). The dipsticks were subsequently immersed in 80 μL of HybriDetect 2T Assay Buffer. No test line development was observed on any of the dipsticks.</P>
           <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>The absence of visible test lines across all samples suggests that the TwinStrepII tag does not bind to the streptavidin test line with sufficient affinity to generate a detectable signal. Consequently, the development of a biotinylation strategy for Tas proteins was identified as a necessary next step to enhance binding efficiency and enable reliable detection in the LFA system.</P>
        <H2 id="heading 3">Vector Construction</H2>
        <H3 id="subheading 10">1st iteration</H3>
        <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>For the biotinylation workflow, we employed <Strong>connectase</Strong>, an archaeal protein ligase that recognizes specific amino acid motifs located at either the N- or C-terminus of a protein and covalently links them to complementary recognition sequences on another peptide or protein. By utilizing <Strong>biotinylated peptides</Strong> containing connectase-recognized motifs, efficient and highly specific enzymatic biotinylation of target proteins can be achieved.  </P>
        <P>Moreover, <Strong>fluorophore-conjugated peptides</Strong> can be used in conjunction with connectase to generate fluorescently labeled Tas proteins. This approach enables direct visualization and quantitative assessment of protein expression levels in crude lysates, as connectase remains active under complex buffer conditions. Fluorescent labeling also provides opportunities for future <Strong>single-molecule or ensemble fluorescence microscopy experiments</Strong> aimed at investigating Tas protein-DNA binding dynamics, providing insights into TIGR-Tas biology. All these applications rely on the presence of a <Strong>connectase recognition tag</Strong> (Cnt tag) engineered into the target protein.  </P>
        <P>Although connectase tags can be introduced at both protein termini, we selected a C-terminal connectase tag (Cnt_Ctag) for the following reasons:  </P>
        <OL>
            <LI>
                <P> When connectase is used for evaluating protein expression efficiency, C-terminal labeling ensures that only full-length proteins are detected, providing a direct measure of translation completeness.  </P>
            </LI>
            <LI>
            <P> The intrinsic enzymatic mechanism of connectase involves cleavage of the C-terminal recognition sequence prior to ligation with an uncleaved N-terminal sequence, allowing the enzyme to simultaneously remove downstream sequences, such as purification tags, during the ligation process.  </P>
            </LI>
            <LI>
            <P>During the C-terminal connectase-mediated ligation workflow, a <Strong>proline aminopeptidase (PAP)</Strong> can be employed to degrade the peptide fragment released from the <Strong>Cnt_Ctag</Strong>, thereby preventing its religation and eliminating the formation of a reversible equilibrium. This enzymatic coupling effectively drives the reaction toward <Strong>complete conversion</Strong>, ensuring efficient biotinylation with 1:1 ratio of protein substrate to biotinylated peptide in reaction mix.  </P>
            </LI>
        </OL>

        <div id="fig-1" className="w-full [&_img]:w-full [&_img]:max-w-full [&_img]:max-h-none [&_img]:h-auto">
        <Figure
            src={engi_clean_conn_fluor_full}
            alt=""
            
            figNumber={1}
            caption="<strong>A</strong> Enzymatic biotinylation workflow utilizing His-tagged connectase to facilitate post-reaction purification. BcPAP (proline aminopeptidase) is employed to degrade the peptide fragment released upon cleavage of the C-terminal connectase tag (Cnt_Ctag), thereby preventing religation and driving the reaction toward completion; <strong>B</strong> Fluorescent labeling of specific proteins directly in crude lysates, enabling background-free visualization and quantification of protein expression; <strong>C</strong> Proposed experimental setup for investigating Tas protein–DNA binding dynamics, where connectase-labeled Tas proteins interact with immobilized, fluorescently labeled DNA targets and the colocalization time of the two fluorescent signal is measured using fluorescence microscopy"
        />
        </div>


        <P>To enable the production of connectase-tagged Tas proteins-while adhering to the modular design principles of iGEM and promoting reproducibility and reusability for future teams-we designed a <Strong>Type IIS standard-based cloning strategy</Strong> for the construction of <Strong>expression systems</Strong> encoding TaTasR, dTaTasR, or FpTasA fused to a <Strong>C-terminal Cnt_Ctag</Strong> and a <Strong>TwinStrepII_His purification tag</Strong>, assembled in a pET-28b(+) backbone - one of the most commonly used vectors for protein expression in <Em>E. coli</Em> cells (<Strong>Fig. 2</Strong>).</P>
        <Figure
            src={cnt_tagged}
            alt=""
           
            caption="<p><strong>Fig. 2</strong> Cnt_Ctagged Tas protein expression vector assembly scheme</p>"
        />
        
        <P>In accordance with the hierarchical architecture of the <Strong>iGEM Type IIS assembly standard</Strong>, the process began with the construction of <Strong>Level 0 (Lvl 0) storage vectors</Strong> via <Strong>Golden Gate (GG) assembly</Strong>, which served as modular components for assembling the final <Strong>Level 1 (Lvl 1) expression constructs</Strong>.</P>
        <CyclePart cycle="build"><H4>Build</H4></CyclePart>
        <P>The Level 0 (Lvl 0) cloning vector <Strong>Sap1-J04450</Strong> was obtained from the <Em>2025 iGEM Distribution Kit</Em>. Subsequently, we amplified individual genetic parts required for construct assembly using PCR. The <Em>taTasR</Em> coding sequence (cds) and the <Strong>TwinStrepII_His purification tag</Strong> were amplified from <Em>pMIIS793_nB</Em>, while the <Em>fpTasA</Em> coding sequence was amplified from <Em>pMIIS644</Em>. Additionally, <Em>pMIIS793_11_nB</Em> served as a template for amplification of the d<Em>taTasR</Em> gene.</P>
        <P>The <Strong>TIGRNA1x3 array</Strong> (containing three repeats of the TIGRNA1 coding sequence) and <Strong>Cnt_Ctag</Strong> sequences were synthesized as two separate single-stranded DNA (ssDNA) oligonucleotides, which were subsequently annealed to generate double-stranded DNA (dsDNA) fragments compatible with <Strong>Golden Gate Assembly (GGA)</Strong> into the Lvl0 storage vectors.</P>
        <P>The employed cloning vector contains an IPTG-inducible <Strong>RFP reporter cassette</Strong>, which is excised and replaced by the insert of interest during GGA. This feature enabled straightforward visual selection of positive clones, as successful insertion resulted in <Strong>loss of RFP expression</Strong>, producing white colonies. However, because colony coloration was occasionally weak, candidate colonies were restreaked on LB agar plates supplemented with 0.5 mM IPTG to enhance color differentiation (<Strong>Fig. 3</Strong>).</P>
        <Figure
            src={engi_restreaking}
            alt=""
           
            caption="<p><strong>Fig.3.</strong> Example of positive clone screening based on RFP loss (anti-RFP selection)</p>"
        />

        <CyclePart cycle="test"><H4>Test</H4></CyclePart>
        <P>Plasmid DNA was purified from the selected white colonies and verified by <Strong>Nanopore sequencing</Strong>. All intended Lvl0 constructs were successfully assembled, with the exception of <Strong>Sap1-Cnt_Ctag</Strong> and <Strong>Sap1-TIGRNA1x3</Strong>.</P>
        <TableWrapper>
            <Table>
            <THead>
                <TR>
                <TH>Construct</TH>
                <TH>Backbone</TH>
                <TH>Parts</TH>
                <TH>Results</TH>
                </TR>
            </THead>
            <TBody>
                <TR>
                <TD>Sap1-C_Strep_tag</TD>
                <TD>Sap1-J04450 (<Link href="https://parts.igem.org/Part:BBa_J04450" target="_blank" rel="noopener noreferrer">BBa_J04450</Link>)</TD>
                <TD>TwinStrepII_His (<Link href="https://registry.igem.org/parts/bba-25b8wmpe" target="_blank" rel="noopener noreferrer">BBa_25B8WMPE</Link>)</TD>
                <TD>100% match with the theoretical sequence</TD>
                </TR>
                <TR>
                <TD>Sap1-dtaTasR</TD>
                <TD>Sap1-J04450 (<Link href="https://parts.igem.org/Part:BBa_J04450" target="_blank" rel="noopener noreferrer">BBa_J04450</Link>)</TD>
                <TD>dtaTasR (<Link href="https://registry.igem.org/parts/bba-2589swpw" target="_blank" rel="noopener noreferrer">BBa_2589SWPW</Link>)</TD>
                <TD>100% match with the theoretical sequence</TD>
                </TR>
                <TR>
                <TD>Sap1-taTasR</TD>
                <TD>Sap1-J04450 (<Link href="https://parts.igem.org/Part:BBa_J04450" target="_blank" rel="noopener noreferrer">BBa_J04450</Link>)</TD>
                <TD>taTasR (<Link href="https://registry.igem.org/parts/bba-251kmehu" target="_blank" rel="noopener noreferrer">BBa_251KMEHU</Link>)</TD>
                <TD>100% match with the theoretical sequence</TD>
                </TR>
                <TR>
                <TD>Sap1-fpTasA</TD>
                <TD>Sap1-J04450 (<Link href="https://parts.igem.org/Part:BBa_J04450" target="_blank" rel="noopener noreferrer">BBa_J04450</Link>)</TD>
                <TD>fpTasA (<Link href="https://registry.igem.org/parts/bba-25zr7v75" target="_blank" rel="noopener noreferrer">BBa_25ZR7V75</Link>)</TD>
                <TD>100% match with the theoretical sequence</TD>
                </TR>
                <TR>
                <TD>Sap1-Cnt_Ctag</TD>
                <TD>Sap1-J04450 (<Link href="https://parts.igem.org/Part:BBa_J04450" target="_blank" rel="noopener noreferrer">BBa_J04450</Link>)</TD>
                <TD>Cnt_Ctag (<Link href="https://registry.igem.org/parts/bba-252624to" target="_blank" rel="noopener noreferrer">BBa_252624TO</Link>)</TD>
                <TD>No white colonies</TD>
                </TR>
                <TR>
                <TD>Sap1-TIGRNA</TD>
                <TD>Sap1-J04450 (<Link href="https://parts.igem.org/Part:BBa_J04450" target="_blank" rel="noopener noreferrer">BBa_J04450</Link>)</TD>
                <TD>tIGRNA1x3 (<Link href="https://registry.igem.org/parts/bba-25tobr5w" target="_blank" rel="noopener noreferrer">BBa_25TOBR5W</Link>)</TD>
                <TD>1 out of 3 array repeats is missing</TD>
                </TR>
            </TBody>
            </Table>


        </TableWrapper>
        <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>We determined that <Strong>Cnt_Ctag</Strong> oligonucleotides failed to hybridize due to the formation of highly stable secondary structures within the ssDNA sequences, which impeded proper annealing.</P>
        <P>Although the <Strong>Sap1-TIGRNA</Strong> construct lacked one of the three intended array repeats, resulting in a <Strong>TIGRNA1x2</Strong> array instead of <Strong>TIGRNA1x3</Strong>, the total functional RNA length (36 nt per TIGRNA unit) remained sufficient to enable RNP formation and target DNA cleavage. Based on evidence from the original source literature, we concluded that the <Strong>TIGRNA1x2 construct</Strong> would be suitable for downstream <Strong>Lvl1 expression construct assembly</Strong> <ScrollLink to={"reference-4"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[4]</ScrollLink>.</P>
        <H3 id="subheading 11">2nd iteration</H3>
        <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>Since the annealing of <Strong>Cnt_Ctag</Strong> from complementary single-stranded DNA oligonucleotides was unsuccessful, we decided to modify our strategy and employ <Strong>PCR amplification</Strong> instead. To obtain the required <Strong>Cnt_Ctag</Strong> sequence, we searched for a DNA template containing this element that could serve as a reliable matrix for amplification. Fortunately, the template plasmid was provided by one of our principal investigators, Constantinos Patinios. Following successful construction of the final missing <Strong>Lvl0 vector</Strong>, the plan was to proceed with <Strong>Level 1 (Lvl1) assembly</Strong> by cloning the designed expression construct into a <Strong>pET-28b(+)</Strong> backbone, which had been linearized by PCR for a second round of <Strong>GGA</Strong>.</P>
        <CyclePart cycle="build_test"><H4>Build and Test</H4></CyclePart>
        <P>Using the provided template, the <Strong>Cnt_Ctag</Strong> sequence was successfully amplified by PCR, enabling the construction of the <Strong>Sap1-Cnt_Ctag Lvl0 storage vector</Strong>. We subsequently advanced to <Strong>Lvl1 assembly</Strong> using GGA.</P>
        <P>After transforming the GGA reaction mixtures, all assembled constructs produced <Strong>high background colony growth</Strong>, resulting in an excessive number of colonies on selection plates. This overgrowth complicated the screening process, as <Strong>positive clones were visually indistinguishable</Strong>, necessitating a large number of <Strong>colony PCR reactions</Strong> to identify correct assemblies. Furthermore, we encountered numerous <Strong>false-positive PCR results</Strong>, which were later refuted by <Strong>Nanopore sequencing</Strong>.</P>
        <TableWrapper>
  <Table>
    <THead>
      <TR>
        <TH>Construct</TH>
        <TH>Backbone</TH>
        <TH>Parts</TH>
        <TH>Results</TH>
      </TR>
    </THead>
    <TBody>
      <TR>
        <TD>p28_taTasR_C-tag</TD>
        <TD>pET-28b(+)</TD>
        <TD>taTasR_Cnt_Ctag_TwinStrepII_His (<Link href="https://registry.igem.org/parts/bba-25676yxe" target="_blank" rel="noopener noreferrer">BBa_25676YXE</Link>) tIGRNA1x2 (<Link href="https://registry.igem.org/parts/bba-25dg0q1d" target="_blank" rel="noopener noreferrer">BBa_25DG0Q1D</Link>)</TD>
        <TD>False positives from colony PCR, sequencing did not confirm any of the successful constructs.</TD>
      </TR>
      <TR>
        <TD>p28_dtaTasR_C-tag</TD>
        <TD>pET-28b(+)</TD>
        <TD>dtaTasR_Cnt_Ctag_TwinStrepII_His (<Link href="https://registry.igem.org/parts/bba-25k1l1r0" target="_blank" rel="noopener noreferrer">BBa_25K1L1R0</Link>) tIGRNA1x2 (<Link href="https://registry.igem.org/parts/bba-25dg0q1d" target="_blank" rel="noopener noreferrer">BBa_25DG0Q1D</Link>)</TD>
        <TD>False positives from colony PCR, sequencing did not confirm any of the successful constructs.</TD>
      </TR>
      <TR>
        <TD>p28_fpTasA_C-tag</TD>
        <TD>pET-28b(+)</TD>
        <TD>fpTasA_Cnt_Ctag_TwinStrepII_His (<Link href="https://registry.igem.org/parts/bba-25rzkj40" target="_blank" rel="noopener noreferrer">BBa_25RZKJ40</Link>) tIGRNA1x2 (<Link href="https://registry.igem.org/parts/bba-25dg0q1d" target="_blank" rel="noopener noreferrer">BBa_25DG0Q1D</Link>)</TD>
        <TD>False positives from colony PCR, sequencing did not confirm any of the successful constructs.</TD>
      </TR>
    </TBody>
  </Table>
</TableWrapper>
        <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>It was concluded that the <Strong>pET-28b(+)</Strong> vector was <Strong>incompatible with the employed GGA strategy and/or its associated components</Strong>, as evidenced by the generation of a high background of non-recombinant colonies. This incompatibility significantly hindered the selection of correct clones, a challenge further exacerbated by the <Strong>absence of a reporter cassette</Strong> in the cloning vector, which would otherwise facilitate visual differentiation between positive and negative transformants.</P>
        <H3 id="subheading 12">3rd iteration</H3>
        <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>To obtain the final expression constructs, we transitioned to the <Strong>pJUMP29-1C(sfGFP)</Strong> cloning vector from the <Em>2025 iGEM Distribution Kit</Em>. This vector carries a <Strong>superfolder GFP (sfGFP)</Strong> reporter gene under the control of the <Strong>constitutive J23119 promoter (<Link href="https://parts.igem.org/Part:BBa_J428326">BBa_J428326</Link>)</Strong>, enabling straightforward visual selection of successful assemblies. Unlike <Strong>pET-28b(+)</Strong>, the <Strong>pJUMP29-1C(sfGFP)</Strong> backbone lacks intrinsic expression elements such as a promoter, ribosome binding site (RBS), or terminator. Consequently, additional components from the kit were required for complete <Strong>Level 1 (Lvl1) Golden Gate Assembly (GGA)</Strong>, including the <Strong>AB_T7_lacO promoter</Strong>, <Strong>BN1_BCD23 RBS</Strong>, and <Strong>EF_T7 terminator</Strong>.</P>
        <CyclePart cycle="build_test"><H4>Build and Test</H4></CyclePart>
        <P>The required genetic parts were successfully obtained from the distribution kit and incorporated into a revised <Strong>Lvl1 GGA</Strong> workflow. Transitioning to the <Strong>pJUMP46-2A</Strong> construct backbone substantially reduced background colony formation, thereby facilitating more efficient clone screening (<Strong>Fig. 4</Strong>).  </P>
         <Figure
            src={engi_petri_leksteles}
            alt=""
           
            caption="<p><strong>Fig. 4.</strong> Reduction of background colony formation and facilitation of clone screening following transition to the pJUMP46-2A backbone</p>"
        />
    
        <P>However, only one out of three assemblies produced <Strong>non-fluorescent colonies</Strong>, and these were subsequently confirmed as <Strong>false positives</Strong> by <Strong>Nanopore sequencing</Strong>.  The complete assembly results are summarized in a table below.</P>
        <TableWrapper>
  <Table>
    <THead>
      <TR>
        <TH>Construct</TH>
        <TH>Backbone</TH>
        <TH>Parts</TH>
        <TH>Assembly results</TH>
      </TR>
    </THead>
    <TBody>
      <TR>
        <TD>pJUMP_taTasR_Ctag</TD>
        <TD>pJUMP46-2A (<Link href="https://parts.igem.org/Part:BBa_J428326" target="_blank" rel="noopener noreferrer">BBa_J428326</Link>)</TD>
        <TD>AB_T7_lacO (<Link href="https://registry.igem.org/parts/bba-j435350" target="_blank" rel="noopener noreferrer">BBa_J435350</Link>) BN1_BCD23 (<Link href="https://registry.igem.org/parts/bba-j435332" target="_blank" rel="noopener noreferrer">BBa_J435332</Link>) taTasR_CntC_TwinStrepII_His (<Link href="https://registry.igem.org/parts/bba-25676yxe" target="_blank" rel="noopener noreferrer">BBa_25676YXE</Link>) tIGRNA1x2 (<Link href="https://registry.igem.org/parts/bba-25dg0q1d" target="_blank" rel="noopener noreferrer">BBa_25DG0Q1D</Link>) EF_T7term (<Link href="https://registry.igem.org/parts/bba-j435361" target="_blank" rel="noopener noreferrer">BBa_J435361</Link>)</TD>
        <TD>No positive clones.</TD>
      </TR>
      <TR>
        <TD>pJUMP_dtaTasR_Ctag</TD>
        <TD>pJUMP46-2A (<Link href="https://registry.igem.org/parts/bba-j428370" target="_blank" rel="noopener noreferrer">BBa_J428370</Link>)</TD>
        <TD>AB_T7_lacO (<Link href="https://registry.igem.org/parts/bba-j435350" target="_blank" rel="noopener noreferrer">BBa_J435350</Link>) BN1_BCD23 (<Link href="https://registry.igem.org/parts/bba-j435332" target="_blank" rel="noopener noreferrer">BBa_J435332</Link>) dtaTasR_CntC_TwinStrepII_His (<Link href="https://registry.igem.org/parts/bba-25k1l1r0" target="_blank" rel="noopener noreferrer">BBa_25K1L1R0</Link>) tIGRNA1x2 (<Link href="https://registry.igem.org/parts/bba-25dg0q1d" target="_blank" rel="noopener noreferrer">BBa_25DG0Q1D</Link>) EF_T7term (<Link href="https://registry.igem.org/parts/bba-j435361" target="_blank" rel="noopener noreferrer">BBa_J435361</Link>)</TD>
        <TD>Few non-fluorescent clones. Sequencing did not confirm successful assembly in selected clones.</TD>
      </TR>
      <TR>
        <TD>pJUMP_fpTasA_Ctag</TD>
        <TD>pJUMP46-2A (<Link href="https://registry.igem.org/parts/bba-j428370" target="_blank" rel="noopener noreferrer">BBa_J428370</Link>)</TD>
        <TD>AB_T7_lacO (<Link href="https://registry.igem.org/parts/bba-j435350" target="_blank" rel="noopener noreferrer">BBa_J435350</Link>) BN1_BCD23 (<Link href="https://registry.igem.org/parts/bba-j435332" target="_blank" rel="noopener noreferrer">BBa_J435332</Link>) fpTasA_CntC_TwinStrepII_His (<Link href="https://registry.igem.org/parts/bba-25rzkj40" target="_blank" rel="noopener noreferrer">BBa_25RZKJ40</Link>) tIGRNA1x2 (<Link href="https://registry.igem.org/parts/bba-25dg0q1d" target="_blank" rel="noopener noreferrer">BBa_25DG0Q1D</Link>) EF_T7term (<Link href="https://registry.igem.org/parts/bba-j435361" target="_blank" rel="noopener noreferrer">BBa_J435361</Link>)</TD>
        <TD>No positive clones.</TD>
      </TR>
    </TBody>
  </Table>
</TableWrapper>
        <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>Although replacing the Lvl1 cloning vector markedly simplified the screening process, the overall assembly remained unsuccessful. The likely cause was the <Strong>increased assembly complexity</Strong>, as the reaction involved six inserts of <Strong>highly variable sizes</Strong>, reducing ligation efficiency. While the assembly strategy could potentially be optimized further. For instance, adjusting insert-to-vector molar ratios or <Strong>performing stepwise sub-assemblies</Strong> prior to final assembly-time constraints prevented additional optimization. Consequently, the final constructs (<Link href="https://registry.igem.org/parts/bba-25676yxe"><Strong>BBa_25676YXE</Strong></Link>, <Link href="https://registry.igem.org/parts/bba-25676yxehttps://registry.igem.org/parts/bba-25k1l1r0"><Strong>BBa_25676YXE</Strong><Strong>BBa_25K1L1R0</Strong></Link>, and <Link href="https://registry.igem.org/parts/bba-25676yxehttps://registry.igem.org/parts/bba-25k1l1r0https://registry.igem.org/parts/bba-25rzkj40"><Strong>BBa_25676YXE</Strong><Strong>BBa_25K1L1R0</Strong><Strong>BBa_25RZKJ40</Strong></Link>) were <Strong>ordered from Twist Bioscience</Strong>, pre-cloned into a <Strong>pET blank (Kan)</Strong> expression vector.</P>
        <H2 id="heading 4">Protein Production (TaTasR_Cnt_Ctag)</H2>
        <H3 id="subheading 13">6th iteration</H3>
        <P>Having obtained the expression vectors for <Strong>Cnt_Ctag-tagged Tas proteins</Strong>, we proceeded to evaluate their performance in subsequent iterations of the <Strong><Em>Protein Production</Em></Strong> <Strong>engineering cycle</Strong>, marking another transition between interconnected engineering cycles as outlined in our design framework.</P>
        <CyclePart cycle="test"><H4>Test</H4></CyclePart>
        <P><Strong>TaTasR_Cnt_Ctag</Strong> was expressed in <Em>E. coli</Em> BL21(DE3) under previously optimized conditions. Protein expression and integrity were assessed using the <Strong>connectase-mediated fluorescent labeling assay</Strong>, as described earlier.</P>
        <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>The connectase assay detected <Strong>two distinct fluorescent bands</Strong> corresponding to Cnt_Ctag-bearing proteins in the crude cell lysate. This observation suggests the presence of a <Strong>truncated TaTasR_Cnt_Ctag variant</Strong>, potentially arising from premature translation termination or proteolytic cleavage.</P>
        <H3 id="subheading 14">7th iteration</H3>
        <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>A plausible explanation for the observed fragmentation of <Strong>TaTasR_Cnt_Ctag</Strong> is proteolytic degradation by endogenous proteases present in <Em>Escherichia coli</Em> BL21(DE3). To evaluate this hypothesis, expression of <Strong>TaTasR_Cnt_Ctag</Strong> was conducted in alternative <Em>E. coli</Em> strains with reduced protease activity. Additionally, the possibility of <Strong>internal translation initiation</Strong> was considered, as the presence of an internal ribosome binding site (RBS) within the coding sequence could lead to production of a truncated polypeptide.</P>
        <CyclePart cycle="build_test"><H4>Build and Test</H4></CyclePart>
        <P>The <Em>E. coli</Em> <Strong>KRX</Strong> and <Strong>HMS174</Strong> strains were selected for expression, as both exhibit lower endogenous protease levels relative to BL21(DE3). Computational analysis of the <Strong>TaTasR_Cnt_Ctag</Strong> mRNA using Salis Lab RBS Calculator tool <ScrollLink to={"reference-5"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">[5]</ScrollLink> revealed a putative internal RBS with a predicted translation initiation rate of <Strong>8,080.42 arbitrary units (a.u.)</Strong>, compared to <Strong>16,012.81 a.u.</Strong> for the RBS of the pET blank (Kan) vector, indicating moderate yet significant translational potential.</P>
        <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>

        <P>Expression in <Em>E. coli</Em> <Strong>HMS174</Strong> yielded no detectable protein, whereas expression in <Strong>KRX</Strong> produced an untruncated form of TaTasR_Cnt_Ctag, albeit at insufficient yield for downstream applications. The predicted open reading frame (ORF) associated with the internal RBS was <Strong>30 base pairs in length</Strong> and <Strong>out of frame</Strong> with the main <Strong>TaTasR_Cnt_Ctag</Strong> ORF, suggesting that the observed truncation was unlikely to result from alternative translation initiation. These results instead support <Strong>proteolytic degradation</Strong> as the most probable cause of protein fragmentation.</P>
        <H3 id="subheading 15">8th iteration</H3>
        <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>As suitable expression conditions that ensured high yield and full-length synthesis of <Strong>TaTasR_Cnt_Ctag</Strong> could not be established, we proceeded with the purification of the available protein using <Strong>Strep-tag affinity chromatography</Strong>. Any truncated variants of the protein were expected to be removed in a subsequent <Strong>size-exclusion chromatography (SEC)</Strong> step.</P>
        <CyclePart cycle="build"><H4>Build</H4></CyclePart>
        <P><Strong>TaTasR_Cnt_Ctag</Strong> was purified via <Strong>streptavidin affinity chromatography</Strong>, achieving a final purity of approximately <Strong>95%</Strong>, as determined by densitometric analysis of SDS-PAGE gels. Notably, only the full-length form of the protein was recovered following affinity chromatography purification without needing SEC, indicating that truncated variants were effectively eliminated.</P>
        <CyclePart cycle="test"><H4>Test</H4></CyclePart>
        <P>Functional activity of purified <Strong>TaTasR_Cnt_Ctag</Strong> was assessed by <Strong>in vitro reconstitution</Strong> with synthetic <Strong>TIGRNA</Strong> followed by target DNA cleavage assays. In addition, the <Strong>thermostability</Strong> of the protein was systematically examined to evaluate its <Strong>structural integrity</Strong> and <Strong>functional stability</Strong> under elevated temperature conditions.</P>
        <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>The presence of a single protein band after purification suggests that the previously observed truncated forms may have resulted from <Strong>premature translation termination</Strong>, yielding incomplete proteins that retained the <Strong>Cnt_Ctag</Strong> sequence but lacked the <Strong>purification tag</Strong>. The high purity of TaTasR_Cnt_Ctag also indicates that the substantial contamination observed during purification of <Strong>TwinStrepII_Sumo_TaTasR</Strong> likely stemmed from <Strong>non-specific interactions involving the SUMO tag</Strong>.</P>
        <P>Enzymatic assays demonstrated that approximately <Strong>8% of TaTasR_Cnt_Ctag</Strong> molecules reconstituted into catalytically active ribonucleoprotein (RNP) complexes, indicating the <Strong>feasibility of employing TaTasR_Cnt_Ctag in lateral flow assay (LFA) applications</Strong>. However, thermal stability analysis revealed pronounced instability, with <Strong>~50% of the protein denaturing at 40 °C</Strong>, underscoring potential challenges for <Strong>LFA deployment in high-temperature environments or during transportation</Strong>, where elevated ambient temperatures could impair protein stability and assay performance.</P>
        <H3 id="subheading 30">9th iteration</H3>
        <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>Insights from the initial <Strong>LFA iteration</Strong> demonstrated that <Strong>protein biotinylation</Strong> is essential for effective binding of ribonucleoprotein (RNP) complexes to the <Strong>streptavidin-coated test line</Strong>. The previously constructed <Strong>TaTasR_Cnt_Ctag</Strong> variant proved highly advantageous, as the incorporated <Strong>CntTag</Strong> enables <Strong>site-specific enzymatic biotinylation</Strong>. This design feature provides a controlled and reproducible strategy for targeted protein modification, thereby facilitating reliable assay performance and improved visualization.</P>
        <CyclePart cycle="build_test"><H4>Build and Test</H4></CyclePart>
        <P><Strong>TaTasR_Cnt_Ctag</Strong> was biotinylated using <Strong>Connectase</Strong> in combination with <Strong>BcPAP (proline aminopeptidase)</Strong> to promote efficient and complete modification. The success of the biotinylation reaction was assessed by SDS-PAGE, with the expected shift in electrophoretic mobility serving as an indicator of successful covalent attachment of the biotinylated peptide.</P>
        <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>The biotinylation reaction resulted in a <Strong>low yield of TaTasR_biotin</Strong>, suggesting that the <Strong>enzyme-to-substrate ratio</Strong> was insufficient to drive the reaction to completion. These findings indicate that <Strong>higher concentrations of Connectase and/or BcPAP</Strong>, or prolonged incubation times, may be necessary to achieve efficient biotin incorporation and optimal labeling efficiency.</P>
        <H3 id="subheading 17">10th iteration</H3>
        <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>Faint bands observed in the SDS-PAGE analysis of the initial biotinylation reaction indicated <Strong>suboptimal modification efficiency</Strong>. To address this, the experimental design was revised by increasing the concentrations of <Strong>Connectase</Strong> and <Strong>BcPAP</Strong> by 100-fold, with the objective of enhancing the rate and completeness of <Strong>TaTasR biotinylation</Strong>.</P>
        <CyclePart cycle="build_test"><H4>Build and Test</H4></CyclePart>
        <P>The revised biotinylation reaction, incorporating a 100-fold increase in <Strong>Connectase</Strong> and <Strong>BcPAP</Strong>, was evaluated and demonstrated <Strong>near-complete biotinylation of TaTasR</Strong> within 2 hours. A <Strong>1 mL preparative-scale reaction</Strong> was subsequently performed, and the reaction mixture was cleaned from 6xHis-tag bearing connectase, BcPAP and TwinStrepII_His tag bearing unreacted TaTasR_Cnt_Ctag using <Strong>nickel-affinity chromatography (Ni-MAC)</Strong>. As expected, the biotinylated protein did <Strong>not bind to the Ni column</Strong>, allowing collection of the <Strong>flow-through</Strong> containing <Strong>TaTasR_biotin</Strong> for downstream applications.</P>
        <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>Increasing the enzyme concentrations by 100-fold significantly <Strong>enhanced the efficiency of the biotinylation reaction</Strong>, yielding fully modified <Strong>TaTasR_biotin</Strong> suitable for use in subsequent <Strong>lateral flow assay (LFA) experiments</Strong>. This adjustment demonstrates the critical role of enzyme-to-substrate ratios in achieving complete and reproducible protein biotinylation.</P>
        <H2 id="heading 5">LFA (Biotin)</H2>
        <H3 id="subheading 32">2nd iteration</H3>
        <P>Following extensive optimization of <Strong>TaTasR protein production and biotinylation</Strong>, one of the primary objectives of this project, obtaining <Strong>biotinylated TaTasR</Strong>, was successfully achieved. With all necessary components prepared, the final step was to evaluate the <Strong>lateral flow assay (LFA)</Strong> performance using the <Strong>biotinylated protein</Strong> in combination with <Strong>TIGRNA-guided target sequences</Strong>.</P>
        <CyclePart cycle="test"><H4>Test</H4></CyclePart>
        <P>A second LFA run was conducted to determine whether biotinylation improved <Strong>test line signal intensity</Strong>. The assay employed <Strong>FAM-labeled Tomo_target1</Strong> as the specific target and <Strong>Tomo_target3</Strong> as an off-target control to assess the binding specificity of the RNP complex.</P>
        <CyclePart cycle="learn"><H4>Learn</H4></CyclePart>
        <P>The biotinylated <Strong>TaTasR RNP complex</Strong> successfully bound to the streptavidin-coated test line, producing a <Strong>visible colorimetric signal</Strong>. However, signal formation was observed for both the target and off-target sequences, indicating <Strong>reduced specificity</Strong> and resulting in <Strong>false-positive outcomes</Strong>. These findings highlight the need for further optimization to improve target discrimination in the LFA system.</P>
        <H3 id="subheading 19">3rd iteration</H3>
        <CyclePart cycle="design"><H4>Design</H4></CyclePart>
        <P>To further improve <Strong>LFA performance</Strong>, particularly with respect to <Strong>signal intensity and target specificity</Strong>, it is necessary to employ an optimized Tas protein exhibiting enhanced DNA-binding fidelity. The currently utilized <Strong>TaTas RNP complex</Strong> demonstrates <Strong>off-target interactions</Strong>, resulting in false-positive signals. To fully demonstrate the flexibility and applicability of the assay, a <Strong>new TIGRNA guide</Strong> will be designed to specifically recognize <Strong><Em>Rickettsia</Em></Strong> <Strong>sp. genomic DNA amplicons</Strong> obtained from the fourth iteration of the <Strong>RPA workflow</Strong>. For the expression of this TIGRNA under a J23119 promoter, a new part will be created (<Link href="https://registry.igem.org/parts/bba-25oiw016">BBa_25OIW016</Link>) and inserted into a pJUMP46-2A vector form iGEM Distribution Kit.</P>
        <H2 id="heading 6">References</H2>
        <OL>
        <LI id="reference-1">R. K. Daher, G. Stewart, M. Boissinot, and M. G. Bergeron, "Recombinase Polymerase Amplification for Diagnostic Applications," <Em>Clin. Chem.</Em>, vol. 62, no. 7, pp. 947–958, July 2016, doi: <Link href="https://doi.org/10.1373/clinchem.2015.245829">10.1373/clinchem.2015.245829</Link>.</LI>
        <LI id="reference-2">M. Schwaiger and P. Cassinotti, "Development of a quantitative real-time RT-PCR assay with internal control for the laboratory detection of tick borne encephalitis virus (TBEV) RNA," <Em>J. Clin. Virol.</Em>, vol. 27, no. 2, pp. 136–145, July 2003, doi: <Link href="https://doi.org/10.1016/S1386-6532(02)00168-3">10.1016/S1386-6532(02)00168-3</Link>.</LI>
        <LI id="reference-3">J. Wang <Em>et al.</Em>, "Enhancement of a recombinase-aided amplification assay using betaine and pullulan," <Em>Infect. Med.</Em>, vol. 1, no. 2, pp. 73–80, June 2022, doi: <Link href="https://doi.org/10.1016/j.imj.2022.06.002">10.1016/j.imj.2022.06.002</Link>.</LI>
        <LI id="reference-4">G. Faure <Em>et al.</Em>, "TIGR-Tas: A family of modular RNA-guided DNA-targeting systems in prokaryotes and their viruses," <Em>Science</Em>, vol. 388, no. 6746, p. eadv9789, May 2025, doi: <Link href="https://doi.org/10.1126/science.adv9789">10.1126/science.adv9789</Link>.</LI>
        <LI id="reference-5">H. M. Salis, E. A. Mirsky, ir C. A. Voigt, „Automated design of synthetic ribosome binding sites to control protein expression“, <Em>Nat Biotechnol</Em>, t. 27, nr. 10, p. 946–950, spal. 2009, doi: 10.1038/nbt.1568.</LI>
        </OL>

  </Paper>
  </div>
  <Footer />
  </>

)}

export default Engineering