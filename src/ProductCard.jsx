// src/components/ProductCard.jsx
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';

const ProductCard = ({ product }) => {
  const { dispatch } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    dispatch({ type: 'cart', product });
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{product.price} $</p>
        <button onClick={handleAddToCart} className="cart-btn">
          Добавить в корзину
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
