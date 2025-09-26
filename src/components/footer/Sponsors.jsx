
import React from "react";
import { logo_igem, sponsor_gmc,sponsor_milenia,sponsor_vu,sponsor_thermo } from "../../static/images";

function Sponsors() {
    return(
        <div className="overflow-hidden h-50 lg:h-70 px-4 w-full grid grid-cols-[0.3fr_10px_1fr]" >
            <div className="flex justify-center items-center w-full">
                <img src={logo_igem} className="h-30 md:h-50 lg:h-70" />
            </div>
            <div className="my-auto w-2 h-3/4 bg-igem-blue opacity-25 rounded-2xl"></div>
            <div className="grid grid-cols-2 justify-center items-center w-full">
                <img src={sponsor_gmc} className="w-1/2" alt="" />
                <img src={sponsor_vu} className="w-1/2" alt="" />
                <img src={sponsor_milenia} className="w-1/2" alt="" />
                <img src={sponsor_thermo} className="w-1/2" alt="" />
            </div>
        </div>
    )
}

export default Sponsors