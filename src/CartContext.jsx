// src/contexts/CartContext.jsx
import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const loadCartFromStorage = () => {
  try {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveCartToStorage = (cart) => {
  localStorage.setItem('cart', JSON.stringify(cart));
};

const cartReducer = (state, action) => {
  let newState;


  
  switch (action.type) {
    case 'cart':
      const existingItemIndex = state.findIndex(item => item.id === action.product.id);
      
      if (existingItemIndex >= 0) {
        // Увеличиваем количество существующего товара
        newState = state.map((item, index) => 
          index === existingItemIndex 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Добавляем новый товар с количеством 1
        newState = [...state, { ...action.product, quantity: 1 }];
      }
      break;
      
    case 'delete':
      newState = state.filter((_, index) => index !== action.index);
      break;
      
    case 'plus':
      newState = state.map((item, index) => 
        index === action.index 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      break;
      
    case 'minus':
      newState = state.map((item, index) => {
        if (index === action.index) {
          if (item.quantity > 1) {
            return { ...item, quantity: item.quantity - 1 };
          }
        }
        return item;
      }).filter(item => item.quantity > 0); // Удаляем если количество 0
      break;
      
    case 'clear':
      newState = [];
      break;
      
    default:
      return state;
  }
  
  saveCartToStorage(newState);
  return newState;
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, loadCartFromStorage());

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);