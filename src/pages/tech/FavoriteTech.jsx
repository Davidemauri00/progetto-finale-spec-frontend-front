import { useContext } from "react";
import ProductCard from "../../component/ProductCard";
import { GlobalContext } from "../../context/GlobalContext";

export default function FavoriteTech (){
    const { favorite, cancFavorite } = useContext(GlobalContext);
    async function  deleteFavorite (obsolete) {
        await cancFavorite(parseInt(obsolete));
    }
    return(
        <div>
            <h1>Lista dei Preferiti</h1>
            <div className="d-flex container flex-wrap">
            {favorite.map(f => {
                return (<ProductCard key={f.id} prop={f}  fun={() => deleteFavorite(f.id)} />)
            })}
            </div>
        </div>
    )
}