import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function ProductCard({ title, image, price }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="card h-100 shadow-sm">
      <img src={image} className="card-img-top" alt={title} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>
        <p className="card-text fw-bold text-success">${price}</p>
        <button
          className="btn btn-primary mt-auto"
          onClick={() => addToCart({ title, image, price })}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
