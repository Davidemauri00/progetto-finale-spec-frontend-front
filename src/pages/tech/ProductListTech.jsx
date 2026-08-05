import { useMemo, useContext, useState, useCallback } from "react";
import { GlobalContext } from "../../context/GlobalContext";
import ProductRow from "../../component/ProductRow";

function debounce(callback, delay) {
  let timer;
    
  return (value) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      callback(value);
    }, delay);
  };
}


export default function ProductListTech (){
    const { techs } = useContext(GlobalContext);
    const [ordinaPer, setOrdinaPer] = useState("accessory");
    const [ordinaSenso, setOrdinaSenso] = useState(1);
    const [filtroQuery, setFiltroQuery] = useState("");

    const ordineIcona = ordinaSenso === 1 ? "↓" : "↑";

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
        return techs.filter(t => t.title.toLowerCase().includes(filtroQuery.toLocaleLowerCase())).sort((a, b) => {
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
    }, [techs, ordinaPer, ordinaSenso, filtroQuery]);

    const debounceFiltro = useCallback(debounce(setFiltroQuery, 300), []);

    return (
    <div>
        <h1>Lista dei Prodotti TECH</h1>
        <div className="mx-5 mb-3">
            <h2>Ricerca Prodotto:</h2>
            <input type="text"
            className="form-control"
            placeholder="Cerca il prodotto..." 
            onChange={e => debounceFiltro(e.target.value)} />
        </div>
        <table className="table table-success table-hover table-striped-columns">
            <thead>
                <tr className="table-dark">
                    <th onClick={() => cambiaOrdine("titolo")}>Titolo {ordinaPer === "titolo" ? ordineIcona : ""}</th>
                    <th onClick={() => cambiaOrdine("categoria")}>Categoria {ordinaPer === "categoria" ? ordineIcona : ""}</th>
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