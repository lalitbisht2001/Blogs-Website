"use client";

import { createContext, useContext, useEffect, useState } from 'react';

const UserInfoContext = createContext();

const UserContext = ({ children }) => {
    const [isUserLogin, setIsUserLogin] = useState(false);
    const [isUserData, setIsUserData] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("userData");
        const loginStatus = localStorage.getItem("isUserLogin");
        if (storedUser && loginStatus === "true") {
            setIsUserLogin(true);
            setIsUserData(JSON.parse(storedUser));
        }
    }, []);

    const loginUser = (userData) => {
        localStorage.setItem("userData", JSON.stringify(userData));
        localStorage.setItem("isUserLogin", "true");
        setIsUserLogin(true);
        setIsUserData(userData);
    };

    const logoutUser = () => {
        localStorage.removeItem("userData");
        localStorage.setItem("isUserLogin", "false");
        setIsUserLogin(false);
        setIsUserData(null);
    };

    return (
        <UserInfoContext.Provider value={{ isUserLogin, isUserData, loginUser, logoutUser }}>
            {children}
        </UserInfoContext.Provider>
    );
};

export default UserContext;

export const useAuth = () => useContext(UserInfoContext);
