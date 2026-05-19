import {Outlet } from "react-router-dom";
import stylesGeneral from '../assets/styles/stylesGeneral.module.css';
import Nav from "../components/Nav";

const MainLayout = () => {
    return (
        <>
            <div className={stylesGeneral.container} >
             
            
            <header className={stylesGeneral.header}>
                    <Nav/>
            </header>
            <main>
             
            <Outlet />
        
            </main>
            
            </div>
        </>
    )
}

export default MainLayout