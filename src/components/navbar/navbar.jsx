import React, { useEffect, useState } from 'react'
import './navbar.scss'
import { Link } from 'react-router-dom'

const Navbar = () => {
    const [dark, setDark] = useState(false)

    useEffect(() => {
        document.body.classList.toggle('dark', dark)
    }, [dark])

    return (
        <header className="main-header">
            <Link to="/">
                <img width="123px" src="/logo25-removebg-preview (1).png" alt="logo" />
            </Link>

            <nav className="nav-left">
                <Link to="/home">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/menu">Menu</Link>
                <Link to="/catering">Catering</Link>
                <Link to="/blog">Blog</Link>
                <Link to="/contact">Contact</Link>

                {/* 🌙 MOON (Dark ON qilish) */}
                {!dark && (
                    <svg
                        onClick={() => setDark(true)}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 122.88 122.89"
                        width={18}
                        height={18}
                        fill="var(--icon-color)"
                    >
                        <path d="M49.06,1.27c2.17-0.45,4.34-0.77,6.48-0.98c2.2-0.21,4.38-0.31,6.53-0.29c1.21,0.01,2.18,1,2.17,2.21c-0.01,0.93-0.6,1.72-1.42,2.03c-9.15,3.6-16.47,10.31-20.96,18.62c-4.42,8.17-6.1,17.88-4.09,27.68c2.29,11.06,8.83,20.15,17.58,25.91c8.74,5.76,19.67,8.18,30.73,5.92c7.96-1.65,14.89-5.49,20.3-10.78c2.64,16.2-1.35,32.07-10.06,44.71c-8.67,12.58-22.03,21.97-38.18,25.29c-16.62,3.42-33.05-0.22-46.18-8.86C4.69,90.45,1.27,73.83,9.53,28.58C17.78,15.57,30.88,5.64,46.91,1.75z" />
                    </svg>
                )}

                {/* ☀️ SUN (Dark OFF qilish) */}
                {dark && (
                    <svg
                        onClick={() => setDark(false)}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 240 240"
                        width={18}
                        height={18}
                        fill="var(--icon-color)"
                    >
                        <path d="M120 51a69 69 0 1 0 0 138a69 69 0 0 0 0-138z" />
                        <path d="M120 0v28M120 212v28M0 120h28M212 120h28" />
                    </svg>
                )}
            </nav>
        </header>
    )
}

export default Navbar
