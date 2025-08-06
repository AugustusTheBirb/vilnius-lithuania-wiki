import React from "react";
import { white_wave} from "../static/images";
function Hero({title}) {
    return (
    <header className="mt-60 justify-between flex flex-col items-center h-80 ">
        <div className="border-4 border-igem-white rounded-2xl">
            <h1 className="z-50 bg-opacity-10 bg-transparent  text-igem-white p-8 text-5xl md:text-8xl">{title}</h1>    
        </div>
        <img src={white_wave} style = {{filter: "drop-shadow(6.74px 5.77px 38.5px rgba(0, 0, 0, 0.75))"}} className="relative z-5 w-full h-32 object-fill" />
    </header>
    )
}

export default Hero