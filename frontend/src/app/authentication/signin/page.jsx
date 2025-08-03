"use client"

import React, { useState } from 'react'
import style from "./signin.module.css";
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/UserContext';

const SignIn = () => {
    const router = useRouter();
    const { loginUser } = useAuth();
    const [isInput, setIsInput] = useState({
        email: "",
        password: ""
    });
    const [error, setError] = useState(null);

    const handleData = (e) => {
        const { name, value } = e.target;
        setIsInput((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:3050/api/blog/signin', isInput, {
                headers: {
                    "Content-Type": "application/json"
                }
            })
            loginUser(res.data.user);
            console.log(res.data);
            setIsInput({
                email: "",
                password: ""
            });
            router.push("/");
        }
        catch (err) {
            setError(err);
            console.log(err);
        }
    }
    return (
        <div className={style.main}>
            <div className={style.container}>
                <h1 className={style.heading}>Login In</h1>
                <form onSubmit={handleSubmit} method='POST' className={style.form}>
                    <div>
                        <p className={style.name}>Email</p>
                        <input
                            name='email'
                            value={isInput.email}
                            onChange={handleData}
                            className={style.input}
                        />
                    </div>
                    <div>
                        <p className={style.name}>Password</p>
                        <input
                            name='password'
                            value={isInput.password}
                            onChange={handleData}
                            className={style.input}
                        />
                    </div>
                    <div className={style.error_div}>
                        {
                            error && <p className={style.error}>{error.response?.data?.message || "Something went wrong"}</p>
                        }
                    </div>
                    <div className={style.btn_div}>
                        <button type='submit' className={style.btn}>Login</button>
                    </div>
                </form>
                <div>
                    <p>Create new Account ? <Link href="/authentication/signup" className={style.link}>SignUp</Link></p>
                </div>
            </div>
        </div>
    )
}

export default SignIn
