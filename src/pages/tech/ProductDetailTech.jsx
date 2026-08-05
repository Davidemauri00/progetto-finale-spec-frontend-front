import { useState, useEffect} from "react";
import { useParams , useNavigate} from "react-router-dom"
const { VITE_API_URL } = import.meta.env;


export default function ProductDetailTech (){
    const { id } = useParams();
    const [singleTech, setSingleTech] = useState({});
    const navigate = useNavigate();
    useEffect(() => {
        fetch(`${VITE_API_URL}/teches/${id}`)
            .then(res => {
                if (!res.ok) {
                throw new Error(`Errore 404! status: ${res.status}`);
                }
                return res.json();
            })
            .then((data) => setSingleTech(data.tech))
            .catch((error) => navigate("/err"));
    }, []);

    return (
        <div>
            <h1>{singleTech.title}</h1>
            <div className="d-flex mb-3 justify-content-evenly">
                <div className="p-2 contenitore-dettaglio">
                    <img src={singleTech.image} alt="immagine prodotto" />
                </div>
                <div className="d-flex flex-column justify-content-center p-2 contenitore-dettaglio border border-4 bg-success-subtle border-success rounded">
                    <div className="m-2">
                        <h2>Categoria:</h2>
                        <p>{singleTech.category}</p>
                    </div>
                    <div className="m-2">
                        <h2>Prezzo:</h2>
                        <p>{singleTech.price}€</p>
                    </div>
                    <div className="m-2">
                        <h2>Marchio:</h2>
                        <p>{singleTech.brand}</p>
                    </div>
                    <div className="m-2">
                        <h2>Dispositivo:</h2>
                        <p>{singleTech.device}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}