"use client";

import { createContext, useContext, useEffect, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [isCart, setIsCart] = useState([]);

    useEffect(() => {
        const storedCart = localStorage.getItem("cartItem");
        if (storedCart) {
            setIsCart(JSON.parse(storedCart));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("cartItem", JSON.stringify(isCart));
    }, [isCart]);

    return (
        <CartContext.Provider value={{ isCart, setIsCart }}>
            {children}
        </CartContext.Provider>
    );
};

export default CartProvider;
