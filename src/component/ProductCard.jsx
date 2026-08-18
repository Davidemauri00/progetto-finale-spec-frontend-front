import { memo } from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = memo(({ prop , fun }) => {
    const nav = useNavigate();
    return(
    <div className="d-flex my-3 mx-3 border border-4 border-success rounded bg-light">
        <div className="contenitore">
            <img src={prop.image} alt="immagine prodotto" align="center" className="mt-2" onClick={() => nav(`/tech/${prop.id}`)}/>
        </div>
        <div className="d-flex flex-column justify-content-evenly contenitore">
            <div className="d-grid justify-content-md-end">
                <button className="btn btn-danger" onClick={fun}>X</button>
            </div>
            <p className="text-center"><strong>Titolo: </strong><br />{prop.title}</p>
            <p><strong>Categoria: </strong><br />{prop.category}</p>
            <p><strong>Prezzo: </strong><br />{prop.price}€</p>
        </div>
    </div>
    )
})

export default ProductCard;