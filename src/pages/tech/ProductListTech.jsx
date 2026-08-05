import { useMemo, useContext, useState } from "react";
import { GlobalContext } from "../../context/GlobalContext";
import ProductRow from "../../component/ProductRow";

export default function ProductListTech (){
    const { techs } = useContext(GlobalContext);
    const [ordinaPer, setOrdinaPer] = useState("accessory");
    const [ordinaSenso, setOrdinaSenso] = useState(1);

    const cambiaOrdine = (campo) => {
        if (ordinaPer === campo){
            setOrdinaSenso(num => num === 1 ? -1 : 1);
        }
        else{
            setOrdinaPer(campo);
            setOrdinaSenso(1);
        }
    }

    const ordineQuery = useMemo(() => {
        return techs.sort((a, b) => {
            let compara;
            if(ordinaPer === "titolo"){
                compara = a.title.localeCompare(b.title);
            }
            else if (ordinaPer === "categoria"){
                const categorie = ["accessory", "gaming", "smartDevice"];
                compara = categorie.indexOf(a.category) - categorie.indexOf(b.category);

            }
            return compara * ordinaSenso;
        });
    }, [techs, ordinaPer, ordinaSenso]);

    return (
    <div>
        <h1>Lista dei Prodotti TECH</h1>
        <table className="table table-success table-hover table-striped-columns">
            <thead>
                <tr className="table-dark">
                    <th onClick={() => cambiaOrdine("titolo")}>Titolo</th>
                    <th onClick={() => cambiaOrdine("categoria")}>Categoria</th>
                </tr>
            </thead>
            <tbody>
                {ordineQuery.map(t => (
                    <ProductRow key={t.id} prop={t}/>
                ))}
            </tbody>
        </table>
    </div>)
}