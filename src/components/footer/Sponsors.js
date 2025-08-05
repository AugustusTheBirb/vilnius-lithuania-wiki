import React from "react";
import { logo_igem, temp_sponsor } from "../../static/images";

function Sponsors() {
    return(
        <div className="h-50 lg:h-100 px-4 w-full grid grid-cols-[1fr_10px_1fr]" >
            <div className="flex justify-center items-center w-full">
                <img src={logo_igem} className="h-30 md:h-50 lg:h-70" />
            </div>
            <div className="my-auto w-2 h-3/4 bg-igem-dblue opacity-25 rounded-2xl"></div>
            <div className="flex justify-center items-center w-full">
                <img src={temp_sponsor} className="h-30 md:h-50 lg:h-70" />
            </div>
        </div>
    )
}

export default Sponsors