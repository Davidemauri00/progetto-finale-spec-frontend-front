import { memo } from "react";
import { Link } from "react-router-dom";

const ProductRow = memo(({ prop }) => {
    return(
        <tr className="table-info">
            <td><Link className="link-underline link-underline-opacity-0" 
                to={`/tech/${prop.id}`}>{prop.title}</Link></td>
            <td>{prop.category}</td>
        </tr>
    )
})

export default ProductRow;