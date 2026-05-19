import {NavLink} from "react-router-dom";
import stylesGeneral from '../assets/styles/stylesGeneral.module.css';
import logo from "../assets/logo.jpeg"
const Nav = () => {
    return (
        <nav className={stylesGeneral.nav}>
                        <div className={stylesGeneral.logo}><img src={logo} alt="logo" /></div>
                        <div className={stylesGeneral.links}>
                            <NavLink to="/" className={({ isActive }) => isActive ? stylesGeneral.active : ''}>Home</NavLink>
                            <NavLink to="/about" className={({ isActive }) => isActive ? stylesGeneral.active : ''}>About</NavLink>
                            <NavLink to="/services" className={({ isActive }) => isActive ? stylesGeneral.active : ''}>Services</NavLink>
                            <NavLink to="/porfolio" className={({ isActive }) => isActive ? stylesGeneral.active : ''}>Portfolio</NavLink>
                            <NavLink to="/contact" className={({ isActive }) => isActive ? stylesGeneral.active : ''}>Contact</NavLink>
                            <button className={stylesGeneral.button}>AGENDAR REUNION</button>
                        </div>
        </nav>
    )
}

export default Nav