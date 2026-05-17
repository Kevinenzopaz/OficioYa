import { useState } from "react";
import CatalogoOficios from "../../Components/CatalogoOficios/catalogoOficios";
import BusquedaHome from "../../Components/BusquedaHome/busquedaHome";
import "./home.css";

export default function Home() {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <>
            <BusquedaHome onSearch={setSearchTerm} />
            <CatalogoOficios searchTerm={searchTerm} />
        </>
    );

}