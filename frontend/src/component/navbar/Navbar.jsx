"use client";

import React, { useEffect, useState } from 'react';
import style from "./navbar.module.css";
import Logo from '@/app/logo/Logo';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/UserContext';
import { useTheme } from '@/context/ThemeContext';

const Navbar = () => {
    const { isUserLogin, logoutUser } = useAuth();
    const { isTheme, Themetoggle } = useTheme();
    const router = useRouter();
    const [hasMounted, setHasMounted] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        setHasMounted(true);
    }, []);

    
    useEffect(() => {
        const handleRouteChange = () => {
            setMenuOpen(false);
        };

        window.addEventListener("hashchange", handleRouteChange);
        window.addEventListener("popstate", handleRouteChange);

        return () => {
            window.removeEventListener("hashchange", handleRouteChange);
            window.removeEventListener("popstate", handleRouteChange);
        };
    }, []);

    if (!hasMounted) return null;

    const handleLogout = () => {
        logoutUser();
        router.push("/");
    };

    return (
        <div className={style.main}>
            <div className={style.logo_div}>
                <Logo />
            </div>

            <div className={style.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <div className={`${style.menu_container} ${menuOpen ? style.open : ""}`}>
                <nav className={style.navbar_div}>
                    <Link href="/" className={style.link}>Home</Link>
                    <Link href="/blog" className={style.link}>Blog</Link>
                    <Link href={isUserLogin ? "/create" : "/authentication/signin"} className={style.link}>Create</Link>
                    <Link href="/daskboard" className={style.link}>Dashboard</Link>
                    <Link href="/admindaskboard" className={style.link}>AdminDashboard</Link>
                </nav>

                <div className={style.button_div}>
                    <button onClick={() => router.push("/profile")} className={style.btn}>Profile</button>
                    {
                        !isUserLogin ? (
                            <button className={style.btn} onClick={() => router.push("/authentication/signin")}>
                                LogIn
                            </button>
                        ) : (
                            <button className={style.btn} onClick={handleLogout}>
                                Logout
                            </button>
                        )
                    }
                    <button onClick={Themetoggle} className={style.theme_btn}>
                        {isTheme === "light" ? "🌙 Dark" : "🌞 Light"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
