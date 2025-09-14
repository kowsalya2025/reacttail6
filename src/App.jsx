import React, { useReducer } from "react";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";

const productsData = [
  { id: 1, name: "Apple", price: 1 },
  { id: 2, name: "Banana", price: 0.5 },
  { id: 3, name: "Orange", price: 0.8 },
];

const cartReducer = (state, action) => {
  switch (action.type) {
    case "add":
      const exists = state.find(item => item.id === action.payload.id);
      if (exists) {
        return state.map(item =>
          item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    case "increment":
      return state.map(item =>
        item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
      );
    case "decrement":
      return state.map(item =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
          : item
      );
    case "remove":
      return state.filter(item => item.id !== action.payload);
    default:
      return state;
  }
};

export default function App() {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);

  return (
    <div className="min-h-screen p-6 bg-white text-black">
      <h1 className="text-3xl font-bold mb-6 text-center">Mini Project 1: Shopping Cart</h1>

      <h2 className="text-xl font-semibold mb-4">Products</h2>
      <ProductList products={productsData} addToCart={(product) => dispatch({ type: "add", payload: product })} />

      <h2 className="text-xl font-semibold mt-6 mb-4">Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty.</p>
      ) : (
        <div className="space-y-2">
          {cart.map(item => (
            <CartItem key={item.id} item={item} dispatch={dispatch} />
          ))}
          <div className="mt-4 text-right font-bold text-lg">Total: ${total}</div>
        </div>
      )}
    </div>
  );
}

