import React from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/hooks.js";

export default function Header() {
  const { state } = useAppContext();
  const cartCount = state.cart.reduce((total, i) => total + i.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          Меню ресторана
        </Link>
        <nav>
          <Link to="/">Меню</Link>
          <Link to="/cart"> Корзина ({cartCount})</Link>
          {state.isAdmin ? (
            <Link to="/admin"> Админ</Link>
          ) : (
            <Link to="/login"> Вход</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
