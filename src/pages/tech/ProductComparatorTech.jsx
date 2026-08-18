import { useEffect, useState } from "react";
import { useContext } from "react";
import { GlobalContext } from "../../context/GlobalContext";
import ProductCard from "../../component/ProductCard";
import { useRef } from "react";
const { VITE_API_URL } = import.meta.env;


export default function ProductComparatorTech (){
    const { techs } = useContext(GlobalContext);
    const [compProduct, setCompProduct] = useState([]);
    const refProdotto = useRef("");

    const getProduct = async (id) => {
        fetch(`${VITE_API_URL}/teches/${id}`)
            .then(res => {
                if (!res.ok) {
                throw new Error(`Errore 404! status: ${res.status}`);
                }
                return res.json();
            })
            .then((data) => setCompProduct(cp => [...cp, data.tech]))
            .catch((error) => navigate("/err"));
    }

    const compareCard = async () => {
        const prodotto = refProdotto.current.value;
        const isPresent = compProduct.some(cp => cp.id == prodotto);
        if(!prodotto.trim()){
            alert("inserisci un prodotto tra le opzioni");
        }
        else if (isPresent){
            alert("il prodotto è già presente");
        }
        else{
            await getProduct(prodotto);
        }
    }
    function cancComp (obsolete) {
        setCompProduct(prec => prec.filter(p => p.id !== obsolete));
    }

    return (
    <div>
        <div className="d-flex my-3">
            <select className="form-select mx-2" ref={refProdotto} >
                <option value="">-scegli un prodotto</option>
                {techs.map((t) => {
                    return (<option value={t.id}>{t.title}</option>)
                })}
            </select>
            <button type="button" className="btn btn-primary mx-2" onClick={() => compareCard()}>Compara</button>
        </div>
        <div className="d-flex container flex-wrap">
            {compProduct.map(ct => {
                return (<ProductCard key={ct.id} prop={ct}  fun={() => cancComp(ct.id)} />)
            })}
        </div>
    </div>
    )
}