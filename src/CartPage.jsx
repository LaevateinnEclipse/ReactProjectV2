// src/pages/CartPage.jsx
import { useCart } from './CartContext';

const CartPage = () => {
  const { cart, dispatch } = useCart();

  const removeFromCart = (index) => {
    dispatch({ type: 'delete', index });
  };

  const increaseQuantity = (index) => {
    dispatch({ type: 'plus', index });
  };

  const decreaseQuantity = (index) => {
    dispatch({ type: 'minus', index });
  };

  const clearCart = () => {
    dispatch({ type: 'clear' });
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="cart-page">
      <h2>Корзина</h2>
      {cart.length === 0 ? (
        <div className="empty-cart">
          Корзина пуста
        </div>
      ) : (
        <>
          <div className="cart-products">
            {cart.map((product, index) => (
              <div key={index} className="cart-product">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="cart-product-image"
                />
                <div className="cart-product-info">
                  <h3 className="cart-product-name">{product.name}</h3>
                  <p className="cart-product-price">{product.price} $</p>
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn"
                      onClick={() => decreaseQuantity(index)}
                    >
                      -
                    </button>
                    <span className="quantity-display">{product.quantity}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => increaseQuantity(index)}
                    >
                      +
                    </button>
                  </div>
                  <p className="item-total">
                    Итого: {(product.price * product.quantity).toFixed(2)} $
                  </p>
                </div>
                <button 
                  className="remove-btn"
                  onClick={() => removeFromCart(index)}
                >
                  Удалить
                </button>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <h3>Общая сумма: {total.toFixed(2)} $</h3>
          </div>
          <button className="clear-btn" onClick={clearCart}>
            Очистить корзину
          </button>
        </>
      )}
    </div>
  );
};

export default CartPage;