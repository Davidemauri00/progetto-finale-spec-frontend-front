import { useState } from "react";

export default function useStorage(key, initValue){
    const [state, setState] = useState(() => {
        const prec = localStorage.getItem(key);
        if(prec){
            return JSON.parse(prec);
        }
        else{
            localStorage.setItem(key, JSON.stringify(initValue));
            return initValue;
        }
    });
    const cambiaState = (newState) => {
        setState(newState);
        localStorage.setItem(key, JSON.stringify(newState));
    }
    return [state, cambiaState];
}