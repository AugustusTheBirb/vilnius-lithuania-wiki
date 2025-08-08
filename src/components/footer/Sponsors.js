
import React from "react";
import { logo_igem, temp_sponsor } from "../../static/images";

function Sponsors() {
    return(
        <div className="h-50 lg:h-70 px-4 w-full grid grid-cols-[1fr_10px_1fr]" >
            <div className="flex justify-center items-center w-full">
                <img src={logo_igem} className="h-30 md:h-50 lg:h-70" />
            </div>
            <div className="my-auto w-2 h-3/4 bg-igem-blue opacity-25 rounded-2xl"></div>
            <div className="flex justify-center items-center w-full">
                <div className="bg-white rounded-full h-30 w-30 md:h-50 lg:h-70 md:w-50 lg:w-70 flex justify-center items-center"><div className="text-xl">a sponsor</div></div>
            </div>
        </div>
    )
}

export default Sponsors