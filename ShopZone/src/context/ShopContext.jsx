
import React, { createContext, useContext, useEffect, useMemo, useReducer} from "react";

import { products as initialProducts } from "../data/products";

const ShopContext = createContext(null);

const saved = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const initialState = {
  products: initialProducts,
  cart: saved("shopzone-cart", []),
  wishlist: saved("shopzone-wishlist", []),
  theme: saved("shopzone-theme", "light"),
  user: saved("shopzone-user", null),
  orders: saved("shopzone-orders", [])
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const found = state.cart.find(
        item => item.id === action.product.id
      );

      const cart = found
        ? state.cart.map(item =>
            item.id === action.product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...state.cart, { ...action.product, quantity: 1 }];

      return { ...state, cart };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.id)
      };

    case "UPDATE_QUANTITY":
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.id
            ? { ...item, quantity: Math.max(1, action.quantity) }
            : item
        )
      };

    case "TOGGLE_WISHLIST":
      return {
        ...state,
        wishlist: state.wishlist.some(
          item => item.id === action.product.id
        )
          ? state.wishlist.filter(
              item => item.id !== action.product.id
            )
          : [...state.wishlist, action.product]
      };

    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light"
      };

    case "LOGIN":
      return { ...state, user: action.user };

    case "LOGOUT":
      return { ...state, user: null };

    case "PLACE_ORDER":
      return {
        ...state,
        orders: [action.order, ...state.orders],
        cart: []
      };

    default:
      return state;
  }
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem("shopzone-cart", JSON.stringify(state.cart));
    localStorage.setItem("shopzone-wishlist", JSON.stringify(state.wishlist));
    localStorage.setItem("shopzone-theme", JSON.stringify(state.theme));
    localStorage.setItem("shopzone-user", JSON.stringify(state.user));
    localStorage.setItem("shopzone-orders", JSON.stringify(state.orders));

    document.documentElement.dataset.theme = state.theme;
  }, [state]);

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const cartTotal = useMemo(
    () => state.cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    ),
    [state.cart]
  );

  const value = {
    ...state,
    cartCount,
    cartTotal,

    addToCart: product =>
      dispatch({ type: "ADD_TO_CART", product }),

    removeFromCart: id =>
      dispatch({ type: "REMOVE_FROM_CART", id }),

    updateQuantity: (id, quantity) =>
      dispatch({ type: "UPDATE_QUANTITY", id, quantity }),

    toggleWishlist: product =>
      dispatch({ type: "TOGGLE_WISHLIST", product }),

    toggleTheme: () =>
      dispatch({ type: "TOGGLE_THEME" }),

    login: user =>
      dispatch({ type: "LOGIN", user }),

    logout: () =>
      dispatch({ type: "LOGOUT" }),

    placeOrder: order =>
      dispatch({ type: "PLACE_ORDER", order })
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }

  return context;
};
