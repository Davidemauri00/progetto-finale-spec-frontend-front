import { useEffect, useState } from "react";

const { VITE_API_URL } = import.meta.env;

const useProducts = () => {
    const [techs, setTechs] = useState([]);

    useEffect(() => {
        fetch(`${VITE_API_URL}/teches`)
            .then((res) => res.json())
            .then((data) => setTechs(data))
            .catch((error) => console.error("Error fetching:", error));
    }, []);
    


    return { techs }
}

export default useProducts;