"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ThemeAuthContext = createContext();

export const ThemeContext = ({ children }) => {
    const [isTheme, setIsTheme] = useState("light");

    useEffect(() => {
        const storedTheme = localStorage.getItem("theme");
        if (storedTheme) {
            setIsTheme(storedTheme);
            document.documentElement.setAttribute("data-theme", storedTheme);
        }
    }, []);

    const Themetoggle = () => {
        const newTheme = isTheme === "light" ? "dark" : "light";
        setIsTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        document.documentElement.setAttribute("data-theme", newTheme);
    };

    return (
        <ThemeAuthContext.Provider value={{ isTheme, Themetoggle }}>
            {children}
        </ThemeAuthContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeAuthContext);
    if (!context) {
        throw new Error("useTheme must be used within ThemeContext");
    }
    return context;
};
