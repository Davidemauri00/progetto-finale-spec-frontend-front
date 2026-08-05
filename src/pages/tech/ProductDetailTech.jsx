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
                <div className="p-2 contenitore">
                    <img src={singleTech.image} alt="immagine prodotto" />
                </div>
                <div className="p-2 contenitore border border-4 bg-success-subtle border-success rounded">
                    <p><strong>Categoria:</strong> {singleTech.category}</p>
                    <p><strong>Prezzo:</strong> {singleTech.price}$</p>
                    <p><strong>Marchio:</strong> {singleTech.brand}</p>
                    <p><strong>tipo di dispositivo:</strong> {singleTech.device}</p>
                </div>
            </div>
        </div>
    )
}