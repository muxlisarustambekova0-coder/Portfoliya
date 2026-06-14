import React from 'react'
import'./Navbar.scss'
import { NavLink } from "react-router-dom";
function Navbar() {
    return (
        <div className="navbar">
            <div className="container">
                <div className="logo">
                    <img src="/logo.png" alt="logo"  className='logoo'/>
                    <h1 className="navbar__title">Muxlisa</h1>
                </div>
                <ul className="navbar__list">
                    <li className="navbar__item"><NavLink to="/" className={({ isActive }) =>isActive ? "navbar__link active" : "navbar__link"}>Home</NavLink></li>
                    <li className="navbar__item"><NavLink to="/Projects" className={({ isActive }) =>isActive ? "navbar__link active" : "navbar__link"}>Projects</NavLink></li>
                    <li className="navbar__item"><NavLink to="/Skills" className={({ isActive }) =>isActive ? "navbar__link active" : "navbar__link"}>Skills</NavLink></li>
                </ul>
            </div>

        </div>
    )
}

export default Navbar