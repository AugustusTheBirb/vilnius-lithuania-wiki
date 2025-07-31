import React from "react";
import { white_wave, ixpose } from "../static/images";

function Paper({ children }) {
    return (
      <>
        <img src={white_wave} className="w-full h-32 object-fill" />
        <div className="w-full flex items-center justify-center pb-8 bg-igem-white">
          <main className="p-4 w-3/4 border-igem-black">{children}</main>
        </div>
      </>
    );
}

export default Paper