
import React from "react";
import { logo_igem, sponsor_foundation, sponsor_seqvision, sponsor_gmc, sponsor_milenia, sponsor_vu, sponsor_thermo } from "../../static/images";

function Sponsors() {
    return(
        <div className="md:h-70 px-4 w-full max-w-screen-2xl mx-auto gap-8 grid sm:grid-cols-[0.3fr_10px_1fr]" >
            <div className="flex justify-center items-center w-full">
                <img src={logo_igem} className="h-30 md:h-50 lg:h-70 object-contain" />
            </div>
            <div className=" mx-auto sm:my-auto w-3/4 h-2 sm:w-2 sm:h-3/4  bg-igem-blue opacity-25 rounded-2xl"></div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 justify-center items-center w-full">
                <img src={sponsor_gmc} className="h-30 max-h-full object-contain" alt="" />
                <img src={sponsor_vu} className="h-30 max-h-full object-contain" alt="" />
                <img src={sponsor_milenia} className="h-30 max-h-full object-contain" alt="" />
                <img src={sponsor_thermo} className="h-30 max-h-full object-contain" alt="" />
                <img src={sponsor_seqvision} className="h-30 max-h-full object-contain" alt="" />
                <img src={sponsor_foundation} className="h-30 max-h-full object-contain" alt="" />
            </div>
        </div>
    )
}

export default Sponsors