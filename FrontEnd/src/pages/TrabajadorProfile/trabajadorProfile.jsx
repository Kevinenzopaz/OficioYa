import { useEffect, useState } from "react";
import TrabajadorMobile from "./trabajadorMobile";
import TrabajadorDesktop from "./trabajadorDesktop";

export default function TrabajadorProfile() {

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };

  }, []);

  return (
    <>
      {isMobile 
        ? <TrabajadorMobile />
        : <TrabajadorDesktop />
      }
    </>
  );
}