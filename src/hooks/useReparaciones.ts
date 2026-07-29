import { useContext } from "react";
import { ReparacionContext } from "../context/ReparacionContext";

function useReparaciones()
{
    const contexto = useContext(ReparacionContext);
    if (!contexto) throw new Error("useReparacion debe usarse dentro de ReparacionProvider");
    return contexto;
}

export { useReparaciones }