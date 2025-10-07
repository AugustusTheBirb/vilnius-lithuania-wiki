import React, { useState, useEffect } from "react";
import NavigationDesktop from "./NavigationDesktop.jsx"
import NavigationMobile from "./NavigationMobile.jsx"

function Navigation() {
    function useWindowWidth() {
        const [width, setWidth] = useState(
            typeof window !== "undefined" ? window.innerWidth : 0
        );

        useEffect(() => {
            const handleResize = () => setWidth(window.innerWidth);
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }, []);

        return width;
    }

    const width = useWindowWidth()



    return (
        <>
            {width < 1000 || width > 1920 ? <NavigationMobile />: <NavigationDesktop />}
        </>
    )
}


export default Navigation