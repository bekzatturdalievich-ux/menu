import React from "react";
import { useAppContext } from "../context/hooks.js";

export default function Cart() {
  const { state, dispatch } = useAppContext();

  const removeItem = (id) =>
    dispatch({ type: "REMOVE_FROM_CART", payload: id });

  const total = state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="cart-page">
      <h2>Корзина</h2>
      {state.cart.map((item) => (
        <div key={item.id} className="cart-item">
          <p>
            {item.name} x {item.quantity}
          </p>
          <p>{item.price * item.quantity} сом</p>
          <button onClick={() => removeItem(item.id)}>Удалить</button>
        </div>
      ))}
      <h3>Итого: {total} сом</h3>
    </div>
  );
}
