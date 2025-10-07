
import React from "react";
import { logo_igem, sponsor_foundation, sponsor_seqvision, sponsor_gmc, sponsor_milenia, sponsor_vu, sponsor_thermo, sponsor_connectase } from "../../static/images";
import { navigate } from "gatsby";

const Sponsors = React.memo(function Sponsors() {
    const [showEmails, setShowEmails] = React.useState(false);

    return(
        <div className="md:h-70 px-4 w-full max-w-screen-2xl mx-auto gap-8 grid sm:grid-cols-[0.3fr_10px_1fr]" >
            <div className="flex justify-center items-center w-full">
                <img
                    src={logo_igem}
                    onClick={() => navigate("https://vilniusigem.lt/")}
                    className="h-30 transition-transform hover:scale-105 cursor-pointer md:h-50 lg:h-70 object-contain"
                    loading="lazy"
                    decoding="async"
                    alt="iGEM Logo"
                />
            </div>
            <div className=" mx-auto sm:my-auto w-3/4 h-2 sm:w-2 sm:h-3/4  bg-igem-blue opacity-25 rounded-2xl"></div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center items-center w-full">
                <img src={sponsor_gmc} onClick={() => navigate("https://www.gmc.vu.lt//")} className="h-30 transition-transform hover:scale-105 cursor-pointer max-h-full object-contain" loading="lazy" decoding="async" alt="GMC Sponsor" />
                <img src={sponsor_vu} onClick={() => navigate("https://vu.lt/")} className="h-30 transition-transform hover:scale-105 cursor-pointer max-h-full object-contain" loading="lazy" decoding="async" alt="VU Sponsor" />
                <img src={sponsor_milenia} onClick={() => navigate("https://www.milenia-biotec.com/en/")} className="h-30 transition-transform hover:scale-105 cursor-pointer max-h-full object-contain" loading="lazy" decoding="async" alt="Milenia Sponsor" />
                <img src={sponsor_thermo} onClick={() => navigate("https://www.thermofisher.com/us/en/home.html")} className="h-30 transition-transform hover:scale-105 cursor-pointer max-h-full object-contain" loading="lazy" decoding="async" alt="Thermo Fisher Sponsor" />
                <img src={sponsor_seqvision} onClick={() => navigate("https://seqvision.com/")} className="h-30 transition-transform hover:scale-105 cursor-pointer max-h-full object-contain" loading="lazy" decoding="async" alt="SeqVision Sponsor" />
                <img src={sponsor_foundation} onClick={() => navigate("https://vuf.lt/en/")} className="transition-transform hover:scale-105 h-30 cursor-pointer max-h-full object-contain" loading="lazy" decoding="async" alt="Foundation Sponsor" />
                <div
                    className="relative h-30 flex items-center justify-center cursor-pointer"
                    onMouseEnter={() => setShowEmails(true)}
                    onMouseLeave={() => setShowEmails(false)}
                >
                    <img
                        src={sponsor_connectase}
                        onClick={() => navigate("https://vuf.lt/en/")}
                        className={`transition-all h-30 max-h-full object-contain ${showEmails ? 'opacity-0' : 'opacity-100 hover:scale-105'}`}
                        loading="lazy"
                        decoding="async"
                        alt="Connectase Sponsor"
                    />
                    {showEmails && (
                        <div className="absolute inset-0 gap-2  flex flex-col items-center justify-center text-md md:text-sm bg-white/90 rounded p-2">
                            <div>mikkel@connectase.bio</div>
                            <div>adrian@connectase.bio</div>
                            <div>costas@connectase.bio</div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
});

export default Sponsors