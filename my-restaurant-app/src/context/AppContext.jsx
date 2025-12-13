import { createContext, useReducer, useEffect } from "react";
import appReducer from "./appReducer.js";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const defaultmenu = [
    {
      id: 1,
      name: "найк",
      price: 350,
      img: "", // Здесь будет ссылка на изображение
      description: "",
    },
    {
      id: 2,
      name: "лоро пиана",
      price: 1200,
      img: "", // Здесь будет ссылка на изображение
      description: "обувь из натуральной кожи",
    },
    {
      id: 3,
      name: "адидас",
      price: 450,
      img: "", // Здесь будет ссылка на изображение
      description: "хорошая спортивная обувь",
    },
  ];

  const storedMenu = JSON.parse(localStorage.getItem("menu"));

  const initialState = {
    menu: storedMenu || defaultmenu,
    cart: [],
    isAdmin: false,
  };

  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    localStorage.setItem("menu", JSON.stringify(state.menu));
  }, [state.menu]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
