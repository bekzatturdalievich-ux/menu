import React from "react";
import { useAppContext } from "../context/hooks.js";

export default function MenuItemCard({ item }) {
  const { dispatch } = useAppContext();

  const addToCart = () => dispatch({ type: "ADD_TO_CART", payload: item });

  return (
    <div className="menu-card">
      <img src={item.img} alt={item.name} />
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <p>{item.price} сом</p>
      <button onClick={addToCart}>+ В Корзину</button>
    </div>
  );
}
