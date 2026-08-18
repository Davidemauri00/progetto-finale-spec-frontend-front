import { useEffect, useState } from "react";
import useStorage from "./../component/useStorage";

const { VITE_API_URL } = import.meta.env;

const useProducts = () => {
    const [techs, setTechs] = useState([]);
    const [favorite, setFavorite] = useStorage("Favorites", []);

    useEffect(() => {
        fetch(`${VITE_API_URL}/teches`)
            .then((res) => res.json())
            .then((data) => setTechs(data))
            .catch((error) => console.error("Error fetching:", error));
    }, []);

    const addFavorite = async (fav) => {
        const res = await fetch(`${VITE_API_URL}/teches/${fav}`);
        const {success, message, tech} = await res.json();
        if (success){
            setFavorite(prec => [...prec, tech]);
        }
        else{
            throw new Error(message);
        }
    }
    
    const cancFavorite = async (obsolete) => {
        const res = await fetch(`${VITE_API_URL}/teches/${obsolete}`);
        const {success, message, tech} = await res.json();
        if (success){
            setFavorite(prec => prec.filter(p => p.id !== obsolete));
        }
        else{
            throw new Error(message);
        }
    }


    return { techs , favorite , addFavorite , cancFavorite }
}

export default useProducts;