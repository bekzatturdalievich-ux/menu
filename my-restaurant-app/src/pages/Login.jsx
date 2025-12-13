import React from "react";
import { useAppContext } from "../context/hooks.js";

export default function Login() {
  const { dispatch } = useAppContext();

  const loginAdmin = () => {
    dispatch({ type: "TOGGLE_ADMIN", payload: true });
  };

  return (
    <div className="login-page">
      <h2>Вход для администратора</h2>
      <button onClick={loginAdmin}>Войти как админ</button>
    </div>
  );
}
