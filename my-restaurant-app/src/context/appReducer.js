export default function appReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.cart.find((i) => i.id === action.payload.id);

      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((i) =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }

      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((i) => i.id !== action.payload),
      };

    case "REMOVE_MENU_ITEM":
      return {
        ...state,
        menu: state.menu.filter((item) => item.id !== action.payload),
      };

    case "ADD_MENU_ITEM":
      return {
        ...state,
        menu: [...state.menu, action.payload],
      };

    case "UPDATE_MENU_ITEM":
      return {
        ...state,
        menu: state.menu.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
      };

    case "TOGGLE_ADMIN":
      return {
        ...state,
        isAdmin: action.payload,
      };

    default:
      return state;
  }
}
