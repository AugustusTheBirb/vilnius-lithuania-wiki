import React from "react";

function Hero({title}) {
    return (
    <header className="mt-60 mb-10 justify-center flex items-center  h-60 ">
        <div className="border-4 border-igem-white rounded-2xl">
            <h1 className="bg-opacity-10 bg-transparent  text-igem-white p-8 text-8xl">{title}</h1>    
        </div>
    </header>
    )
}

export default Hero