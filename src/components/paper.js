import React from "react";

import SideNav from "../components/navigation/SideNavAlt"
function Paper({ children }) {
    return (
      <>

        <div className="grid grid-cols-8 w-full justify-center pb-8 bg-igem-white">
          <SideNav className="col-start-1 col-end-3 w-full" />
          <main className="px-16 col-start-3 col-end-9 w-full border-igem-black">{children}</main>
        </div>
      </>
    );
}

export default Paper