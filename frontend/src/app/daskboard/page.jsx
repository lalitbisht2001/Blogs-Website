"use client"
import React, { useContext } from 'react'
import style from "./daskboard.module.css"
import { CartContext } from '@/context/CartContext';
import { FaTrash } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import useCart from '@/customHook/useCart';

const Daskboard = () => {
  const { isCart } = useContext(CartContext);
  const { removeCartItem } = useCart();
  const router = useRouter();

  return (
    <div className={style.main}>
      <h1 className={style.heading}>Your Saved Blogs</h1>
      <div className={style.container}>
        {
          isCart.map((blog) => (
            <div key={blog._id} className={style.card}>
              <img
                src={blog.cover_image}
                alt={blog.title}
                className={style.img}
              />
              <div className={style.info_div}>
                <div className={style.div_line}>
                  <p className={style.name}>Title</p>
                  <p className={style.value}>{blog.title}</p>
                </div>
                <div className={style.div_line}>
                  <p className={style.name}>Category</p>
                  <p className={style.value}>{blog.category}</p>
                </div>
                <div className={style.div_line}>
                  <p className={style.name}>
                    Likes
                  </p>
                  <p className={style.value}>{blog.likes.length}</p>
                </div>
                <div className={style.button_div}>
                  <button className={style.btn} onClick={() => router.push(`/blog/${blog._id}`)}>
                    Watch
                  </button>
                  <button className={style.btn} onClick={() => removeCartItem(blog)}>
                    <FaTrash /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Daskboard
