import React from "react";
import Navigation from "../components/navigation/Navigation"
import { AccessibilityWidget } from "../components/accesibillity/AccesibillityWidget"
import Footer from "../components/footer/Footer"
import Hero from "../components/Hero"
import Paper from "../components/paper"
import { Link as ScrollLink } from "react-scroll";
import { H2, H3, P, Strong, Em, Link, TableWrapper, Table, THead, TBody, TR, TH, TD } from "../components/restyledHTML";
import { header_parts } from "../static/images";

function Parts() {
  return(
  <>
  <Navigation />
  <AccessibilityWidget />
  <div className="flex flex-col bg-cover bg-center bg-no-repeat w-full" style={{ background: "linear-gradient(90deg, #003049 0%, #761113 100%)"}}>
  <Hero title="Parts" bg_img={header_parts}/>
  <Paper showSideNav={false}>

<P>Our project, <Strong>IXPOSE,</Strong> integrates a novel and an established biological system to create an innovative framework for nucleic acid detection: the <Strong>TIGR–Tas</Strong> and <Strong>Connectase systems</Strong> (see <ScrollLink to={"subheading 1"} smooth={true} duration={500} offset={-20} className="cursor-pointer text-blue-500 hover:underline">COMPOSITE PARTS</ScrollLink>).</P>
<P>The <Strong>TIGR–Tas</Strong> system, <Strong>discovered in 2025</Strong>, represents an entirely new class of <Strong>RNA-guided DNA-targeting effectors</Strong>. Unlike CRISPR-Cas, <Strong>Tas proteins do not require a protospacer adjacent motif (PAM)</Strong>, allowing for more flexible and precise DNA recognition. Each Tas effector forms a complex with a short guide RNA (<Strong>TIGRNA</Strong>), providing highly specific target binding, which reduces false positives and increases diagnostic accuracy. IXPOSE marks <Strong>the first use</Strong> of TIGR-Tas in iGEM and synthetic biology.</P>
<P>A crucial component in developing a functional <Strong>lateral flow assay</Strong> (LFA) was the <Strong>Connectase</Strong> enzyme, a highly efficient <Strong>protein ligase</Strong> capable of <Strong>site-specific labeling with nearly 100% yield</Strong>. The peptide tag, recognized by Connectase, enables protein conjugation, surface immobilization, and the addition of functional modifications, such as <Strong>biotin, digoxigenin, or fluorophores</Strong>. In our system, Connectase serves as a <Strong>bioconjugation tool</Strong>, enabling the stable linkage of biomolecules and enhancing the modularity and robustness of the diagnostic platform.</P>
<P>These parts form the basis of the <Strong>IXPOSE</Strong> diagnostic system, a portable, field-ready platform that combines <Strong>TIGR-Tas-based target recognition</Strong> with <Strong>Connectase-mediated molecular coupling</Strong>. ​</P>

    <H2 id="heading 0">PART COLLECTION</H2>
<H3 id="subheading 0">BASIC PARTS</H3>
<TableWrapper>
<Table>
<THead>
<TR><TH>Name</TH><TH>Description</TH><TH>Type</TH><TH>Part name</TH><TH>New/Existing</TH></TR>
</THead>
<TBody>
<TR><TD>J23119 promoter</TD><TD>J23119 is the "consensus" promoter sequence and the strongest member of the Anderson family.</TD><TD>Promoter</TD><TD><Link href="https://parts.igem.org/Part:BBa_J23119"><Strong>BBa_J23119</Strong></Link></TD><TD>Existing</TD></TR>
<TR><TD>AB_T7_lacO</TD><TD>The T7 promoter with LacO regulation regions defined as an AB part.</TD><TD>Promoter</TD><TD><Link href="https://registry.igem.org/parts/bba-j435350"><Strong>BBa_J435350</Strong></Link></TD><TD>Existing</TD></TR>
<TR><TD>BN1_BCD23</TD><TD>A strong BiCistronic Designed (BCDs) RBS. BCDs reduce the variation in RBS-CDS pairing. Defined as a BN1 part.</TD><TD>RBS</TD><TD><Link href="https://registry.igem.org/parts/bba-j435332"><Strong>BBa_J435332</Strong></Link></TD><TD>Existing</TD></TR>
<TR><TD>EF_T7term</TD><TD>Strong T7 terminator, defined as an EF part.</TD><TD>Terminator</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-j435361">BBa_J435361</Link></Strong></TD><TD>Existing</TD></TR>
<TR><TD>pJUMP46-2A</TD><TD>Type IIS L2 Cloning Plasmid with GFP reporter.</TD><TD>Plasmid backbone</TD><TD><Link href="https://registry.igem.org/parts/bba-j428370"><Strong>BBa_J428370</Strong></Link></TD><TD>Existing</TD></TR>
<TR><TD>TwinStrepII_His</TD><TD>Codes a double TwinStrepII tag containing His-tag and flexible glycine and serine amino acid linker.</TD><TD>Coding</TD><TD><Link href="https://registry.igem.org/parts/bba-25b8wmpe"><Strong>BBa_25B8WMPE</Strong></Link></TD><TD>New</TD></TR>
<TR><TD>Cnt_Ctag</TD><TD>Codes a C-terminal tag that allows specific protein labelling using the Connectase enzyme.</TD><TD>Coding</TD><TD><Link href="https://registry.igem.org/parts/bba-252624to"><Strong>BBa_252624TO</Strong></Link></TD><TD>New</TD></TR>
<TR><TD>Cnt_Ntag</TD><TD>Codes a N-terminal tag that allows specific protein labelling using the Connectase enzyme.</TD><TD>Coding</TD><TD><Link href="https://registry.igem.org/parts/bba-2578ecdj"><Strong>BBa_2578ECDJ</Strong></Link></TD><TD>New</TD></TR>
<TR><TD>taTasR</TD><TD>Encodes a TaTasR protein.</TD><TD>Coding</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-251kmehu">BBa_251KMEHU</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>dtaTasR</TD><TD>Encodes a dTaTasR protein (dead TaTasR).</TD><TD>Coding</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-2589swpw">BBa_2589SWPW</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>fpTasA</TD><TD>Encodes FpTasA protein.</TD><TD>Coding</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25zr7v75">BBa_25ZR7V75</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>tIGRNA1</TD><TD>Original synthetic TIGRNA targeting custom DNA sequence TTGCCTTAGGGGCTTGCA.</TD><TD>gRNA_gene</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25unvgwn">BBa_25UNVGWN</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>tIGRNA1x2</TD><TD>Original synthetic two-repeat TIGRNA targeting custom DNA sequence TTGCCTTAGGGGCTTGCA.</TD><TD>gRNA_gene</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25dg0q1d">BBa_25DG0Q1D</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>tIGRNA1x3</TD><TD>Original synthetic three-repeat TIGRNA targeting custom DNA sequence TTGCCTTAGGGGCTTGCA.</TD><TD>gRNA_gene</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25tobr5w">BBa_25TOBR5W</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>tIGRNA2</TD><TD>Original synthetic TIGRNA targeting custom DNA sequence GAATGCCATTGATAAGTG.</TD><TD>gRNA_gene</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25sq3dex">BBa_25SQ3DEX</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>target_1</TD><TD>A 60 bp long dsDNA containing a protospacer targeted by TIGRNA1; on the 5’ end labeled with Tye665 and on the 3' with Cy3.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25iqgls1">BBa_25IQGLS1</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Tomo_target_1</TD><TD>A 196 bp double-stranded DNA (dsDNA) sequence containing a protospacer targeted by TIGRNA1.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25tu0leo">BBa_25TU0LEO</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Tomo_target_2</TD><TD>Tomo_target_1 containing a C162A mutation.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25b88boa">BBa_25B88BOA</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Tomo_target_3</TD><TD>Tomo_target_1 with a fragment from 28S rRNA instead of a protospacer; a non-target control for Tomo_target_1.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25xzj2pp">BBa_25XZJ2PP</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Moto_target_1.49</TD><TD>A 139 bp dsDNA sequence containing a protospacer targeted by TIGRNA2; on-target.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25d8fmks">BBa_25D8FMKS</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Moto_target_5.20</TD><TD>A 116 bp dsDNA containing a protospacer targeted by TIGRNA2; off-target T19A mismatch.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25gb8kqr">BBa_25GB8KQR</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Moto_target_2.73</TD><TD>A 116 bp dsDNA sequence containing a protospacer targeted by TIGRNA2; off-target T7G mismatch.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25jpw1gn">BBa_25JPW1GN</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Moto_target_2.74</TD><TD>A 115 bp dsDNA containing a protospacer targeted by TIGRNA2; off-target dA14 mismatch.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25nwkxpq">BBa_25NWKXPQ</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Moto_target_3.36</TD><TD>A 128 bp dsDNA control sequence for TIGRNA2 targeting.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25k66rtn">BBa_25K66RTN</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>tIGRNA_nuoGx1</TD><TD>TIGRNA sequence for targeting <Em>Rickettsia slovaca</Em> target gene nuoG<Em>.</Em></TD><TD>gRNA_gene</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25oiw016">BBa_25OIW016</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Borrelia bavariensis <Em>flaB</Em> gene fragment</TD><TD>A fragment of the <Em>Borrelia bavariensis flaB</Em> gene was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25ygr26n">BBa_25YGR26N</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Borrelia garinii <Em>FlaB</Em> gene fragment</TD><TD>A fragment of the <Em>Borrelia garinii</Em> <Em>flaB</Em> gene was used as a matrix for recombinase polymerase amplification (RPA) as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25o1pdx7">BBa_25O1PDX7</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Borrelia burgdorferi <Em>FlaB</Em> gene fragment</TD><TD>A fragment of the <Em>Borrelia burgdorferi</Em> <Em>flaB</Em> gene was used as a matrix for recombinase polymerase amplification (RPA) as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25t98nnu">BBa_25T98NNU</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>Borrelia afzelii <Em>FlaB</Em> gene fragment</TD><TD>A fragment of the <Em>Borrelia afzelii flaB</Em> gene was used as a matrix for recombinase polymerase amplification (RPA) as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25065sou">BBa_25065SOU</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_japonica</Em>_target_1</TD><TD>A fragment of the <Em>nuoG</Em> gene was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25i8p8f5">BBa_25I8P8F5</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_helvetica</Em>_target_1</TD><TD>A fragment of the <Em>nuoG</Em> gene was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25io6sbr">BBa_25IO6SBR</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_monacensis</Em>_target_1</TD><TD>A fragment of the nqo3 (ortholog of nuoG in <Em>R. monacensis</Em>) gene was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25gqoxrx">BBa_25GQOXRX</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_helvetica</Em>_target_2</TD><TD>A fragment of the <Em>virB6</Em> gene was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-259wdivh">BBa_259WDIVH</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_slovaca</Em>_target_1</TD><TD>A fragment of the <Em>nuoG</Em> gene was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25r3site">BBa_25R3SITE</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_monacensis</Em>_target_2</TD><TD>A fragment of the <Em>virB6</Em> ortholog gene in <Em>R. monacensis</Em> was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25rtl1z6">BBa_25RTL1Z6</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_japonica</Em>_target_2</TD><TD>A fragment of the <Em>virB6</Em> ortholog gene in <Em>R. japonica</Em> was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25p8bz8u">BBa_25P8BZ8U</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_helvetica</Em>_target_2</TD><TD>A fragment of the <Em>virB6</Em> gene was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-259wdivh">BBa_259WDIVH</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_slovaca</Em>_target_3</TD><TD>A fragment of the <Em>ruvC</Em> gene was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25xqj1g8">BBa_25XQJ1G8</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_helvetica</Em>_target_3</TD><TD>A fragment of the <Em>ruvC</Em> gene was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25nbcenw">BBa_25NBCENW</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_monacensis</Em>_target_3</TD><TD>A fragment of the <Em>ruvC</Em> gene was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-257jnnt8">BBa_257JNNT8</Link></Strong></TD><TD>New</TD></TR>
<TR><TD><Em>Rickettsia_japonica</Em>_target_3</TD><TD>A fragment of the <Em>ruvC</Em> gene was used as a matrix for recombinase polymerase amplification (RPA), serving as a stand-in for the organism.</TD><TD>DNA (Deprecated)</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25oknwmr">BBa_25OKNWMR</Link></Strong></TD><TD>New</TD></TR>
</TBody>
</Table>
</TableWrapper>
<H3 id="subheading 1">COMPOSITE PARTS</H3>
<TableWrapper>
<Table>
<THead>
<TR><TH>Name</TH><TH>Description</TH><TH>Type</TH><TH>Part name</TH><TH>New/Existing</TH></TR>
</THead>
<TBody>
<TR><TD>TIGRNA_Moto</TD><TD>tIGRNA2 expression unit under Anderson promoter (J23119), for targeting Moto targets.</TD><TD>gRNA_gene</TD><TD><Link href="https://registry.igem.org/parts/bba-25c3o8jk"><Strong>BBa_25C3O8JK</Strong></Link></TD><TD>New</TD></TR>
<TR><TD>taTasR_CntC_TwinStrepII_His</TD><TD>TaTasR_Cnt_Ctag</TD><TD>Coding</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25676yxe">BBa_25676YXE</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>dtaTasR_CntC_TwinStrepII_His</TD><TD>dTaTasR_Cnt_Ctag</TD><TD>Coding</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25k1l1r0">BBa_25K1L1R0</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>fpTasA_CntC_TwinStrepII_His</TD><TD>fpTasA_Cnt_Ctag</TD><TD>Coding</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25rzkj40">BBa_25RZKJ40</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>TwinStrepII_His_SUMO_taTasR</TD><TD>TwinStrepII_Sumo_TaTasR</TD><TD>Coding</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25rqhkpw">BBa_25RQHKPW</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>TwinStrepII_His_SUMO_dtaTasR</TD><TD>TwinStrepII_Sumo_dTaTasR</TD><TD>Coding</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25gsvlzn">BBa_25GSVLZN</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>TwinStrepII_His_SUMO_CntN_taTasR</TD><TD>Ntag_Cnt_taTasR</TD><TD>Coding</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25y3lw66">BBa_25Y3LW66</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>TwinStrepII_His_SUMO_CntN_dtaTasR</TD><TD>Ntag_Cnt_dtaTasR</TD><TD>Coding</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25hp80as">BBa_25HP80AS</Link></Strong></TD><TD>New</TD></TR>
<TR><TD>TwinStrepII_His_SUMO_CntN_fpTasA</TD><TD>Ntag_Cnt_fpTasA</TD><TD>Coding</TD><TD><Strong><Link href="https://registry.igem.org/parts/bba-25ef7dsz">BBa_25EF7DSZ</Link></Strong></TD><TD>New</TD></TR>
</TBody>
</Table>
</TableWrapper>

  </Paper>
  </div>
  <Footer />
  </>

)}

export default Parts