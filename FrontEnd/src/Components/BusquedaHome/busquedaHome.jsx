import { useState, useEffect, useRef } from "react";
import { getOficios } from "../../Services/oficioService.js";
import "./busquedaHome.css";

export default function BusquedaHome({ onSearch }) {
    const [localSearchTerm, setLocalSearchTerm] = useState("");
    const [oficios, setOficios] = useState([]);
    const [filteredOficios, setFilteredOficios] = useState([]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const wrapperRef = useRef(null);

    useEffect(() => {
        const cargarOficios = async () => {
            try {
                const data = await getOficios();
                setOficios(data);
            } catch (err) {
                console.error("Error al obtener los oficios:", err);
            }
        };
        cargarOficios();
    }, []);

    useEffect(() => {
        if (localSearchTerm.trim() === "") {
            setFilteredOficios([]);
            setIsDropdownOpen(false);
        } else {
            const results = oficios.filter(oficio =>
                oficio.titulo.toLowerCase().includes(localSearchTerm.toLowerCase())
            );
            setFilteredOficios(results);
        }
    }, [localSearchTerm, oficios]);

    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [wrapperRef]);

    const handleSearch = (term) => {
        setLocalSearchTerm(term);
        setIsDropdownOpen(false);
        if (onSearch) {
            onSearch(term);
        }
    };

    const handleInputChange = (e) => {
        const val = e.target.value;
        setLocalSearchTerm(val);
        if (val.trim() !== "") {
            setIsDropdownOpen(true);
        }
        if (val.trim() === "" && onSearch) {
            onSearch("");
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && localSearchTerm.trim() !== "") {
            handleSearch(localSearchTerm);
            setIsDropdownOpen(false);
        }
    };

    return (
        <div className="busqueda-home-container">
            <h1 className="busqueda-title">¿Qué estás buscando?</h1>

            <div className="busqueda-input-wrapper" ref={wrapperRef}>
                <input
                    type="text"
                    className="busqueda-input"
                    placeholder="Busca electricistas, plomeros o cualquier profesional..."
                    value={localSearchTerm}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => {
                        if (filteredOficios.length > 0) setIsDropdownOpen(true);
                    }}
                />
                <div className="busqueda-icon" onClick={() => handleSearch(localSearchTerm)}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                </div>

                {isDropdownOpen && (
                    <ul className="busqueda-dropdown">
                        {filteredOficios.map((oficio) => (
                            <li
                                key={oficio._id}
                                onClick={() => {
                                    setIsDropdownOpen(false);
                                    handleSearch(oficio.titulo);
                                }}
                            >
                                <span className="dropdown-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="11" cy="11" r="8"></circle>
                                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                    </svg>
                                </span>
                                {oficio.titulo.charAt(0).toUpperCase() + oficio.titulo.slice(1)}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="busqueda-popular">
                <span className="popular-label">Popular:</span>
                <span onClick={() => handleSearch("electricista")} className="popular-link" style={{ cursor: 'pointer' }}>Electricista</span>
                <span onClick={() => handleSearch("plomero")} className="popular-link" style={{ cursor: 'pointer' }}>Plomero</span>
                <span onClick={() => handleSearch("gasista")} className="popular-link" style={{ cursor: 'pointer' }}>Gasista</span>
            </div>
        </div>
    );
}
