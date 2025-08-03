"use client";

import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const useCart = () => {
  const { isCart, setIsCart } = useContext(CartContext);

  const addToCart = (item) => {
    const exists = isCart.some(cartItem => cartItem._id === item._id);
    if (!exists) {
      setIsCart([...isCart, item]);
    }
  };

  const removeCartItem = (item) => {
    const updated = isCart.filter(cartItem => cartItem._id !== item._id);
    setIsCart(updated);
  };

  const isInCart = (id) => {
    return isCart.some(cartItem => cartItem._id === id);
  };

  const toggleCart = (item) => {
    if (isInCart(item._id)) {
      removeCartItem(item);
    } else {
      addToCart(item);
    }
  };

  return {
    isCart,
    addToCart,
    removeCartItem,
    isInCart,
    toggleCart,
  };
};

export default useCart;
