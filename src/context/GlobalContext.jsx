import { createContext, useState , useEffect } from "react";
const { VITE_API_URL } = import.meta.env;
import useProducts from "../hooks/useProducts";

export const GlobalContext = createContext();

export function GlobalProvider({ children }) {
    
    const productData = useProducts();

    return (
        <GlobalContext.Provider value={{ ...productData }}>
            {children}
        </GlobalContext.Provider>
    )
}