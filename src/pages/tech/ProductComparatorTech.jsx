import { useState } from "react";
import { useContext } from "react";
import { GlobalContext } from "../../context/GlobalContext";


export default function ProductComparatorTech (){
    const { techs } = useContext(GlobalContext);
    const [compProduct, setCompProduct] = useState([]);
    return (
    <div>
        <div className="d-flex my-3">
            <select className="form-select mx-2" name="prodotti" >
                <option value="">-scegli un prodotto</option>
                {techs.map((t) => {
                    return (<option key={t.id} value={t.title}>{t.title}</option>)
                })}
            </select>
            <button type="button" className="btn btn-primary mx-2">Compara</button>
        </div>
        <div></div>
    </div>
    )
}