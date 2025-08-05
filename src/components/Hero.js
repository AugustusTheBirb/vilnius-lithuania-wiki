import React from "react";
import { white_wave} from "../static/images";
function Hero({title}) {
    return (
    <header className="mt-60 justify-between flex flex-col items-center h-80 ">
        <div className="border-4 border-igem-white rounded-2xl">
            <h1 className="z-50 bg-opacity-10 bg-transparent  text-igem-white p-8 text-5xl md:text-8xl">{title}</h1>    
        </div>
        <img src={white_wave} className="w-full h-32 object-fill" />
    </header>
    )
}

export default Hero