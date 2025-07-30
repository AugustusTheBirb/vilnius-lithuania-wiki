import React from "react";
import { white_wave } from "../static/images";
import { img } from "framer-motion/client";


function Paper({ children }) {
    return(
        <>
        <img src={white_wave} className="mr-" alt="" />
        <div className="w-full flex items-center justify-center pb-8 bg-igem-white">
            <main className="p-4 w-3/4 border-igem-black">
                {children}
            </main>
        </div>
        </>
    )
}

export default Paper