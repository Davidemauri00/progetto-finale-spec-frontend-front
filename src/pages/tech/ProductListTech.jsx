import { useContext } from "react";
import { GlobalContext } from "../../context/GlobalContext";
import ProductRow from "../../component/ProductRow";

export default function ProductListTech (){
    const { techs } = useContext(GlobalContext);
    return (
    <div>
        <h1>Lista dei Prodotti TECH</h1>
        <table className="table">
            <thead>
                <tr className="">
                    <th>Titolo</th>
                    <th>Categoria</th>
                </tr>
            </thead>
            <tbody>
                {techs.map(t => (
                    <ProductRow key={t.id} prop={t}/>
                ))}
            </tbody>
        </table>
    </div>)
}