import { useEffect, useState } from "react";

const { VITE_API_URL } = import.meta.env;

const useProducts = () => {
    const [techs, setTechs] = useState([]);
    const [cameras, setCameras] = useState([]);
    useEffect(() => {
        fetch(`${VITE_API_URL}/teches`)
            .then((res) => res.json())
            .then((data) => setTechs(data))
            .catch((error) => console.error("Error fetching:", error));
        fetch(`${VITE_API_URL}/cameras`)
            .then((res) => res.json())
            .then((data) => setCameras(data))
            .catch((error) => console.error("Error fetching:", error));
    }, []);

    return {techs, cameras}
}

export default useProducts;