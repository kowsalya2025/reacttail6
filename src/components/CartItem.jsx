import React from "react";

export default function CartItem({ item, dispatch }) {
  return (
    <div className="flex justify-between items-center p-2 border rounded hover:bg-gray-100">
      <div>
        <p className="font-medium">{item.name}</p>
        <p className="text-gray-500">${item.price} × {item.quantity}</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => dispatch({ type: "decrement", payload: item.id })}
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          -
        </button>
        <button
          onClick={() => dispatch({ type: "increment", payload: item.id })}
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          +
        </button>
        <button
          onClick={() => dispatch({ type: "remove", payload: item.id })}
          className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
