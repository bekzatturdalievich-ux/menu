import React from "react";
import { useAppContext } from "../context/hooks.js";
import MenuItemCard from "../components/MenuItemCard.jsx";

export default function Menu() {
  const { state } = useAppContext();

  return (
    <div className="menu-page">
      {state.menu.map((item) => (
        <MenuItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
