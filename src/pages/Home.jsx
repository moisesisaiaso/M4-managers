import styleHome from "../assets/styles/styleHome.module.css";
import background from "../assets/fondo.jpeg"

const Home = () => {
    return (
        <>
            <img src={background} alt=""  className={styleHome.background}/>
            <div className={styleHome.container}>
                <section className={styleHome.section1}>
                    <h3>ESTRATEGIA.INNOVACION.RESULTADOS</h3>
                    <h2>Construimos marcas digitales que <span>dominan el mercado</span></h2>
                    <p>Agengia internacional especializada en branding, marketing digital, automatizacion y crecimiento empresarial</p>
                    <div className={styleHome.buttons}>
                        <button className={`${styleHome.button} ${styleHome.button1}`}> <i class="fa-regular fa-calendar fa-lg"></i>
AGENDAR REUNION</button>
                        <button className={`${styleHome.button} ${styleHome.button2}`}> EXPLORAR SERVICIOS</button>
                    </div>

                </section>
                <section className={styleHome.section2}></section>
                
            </div>
        </>
    )
}

export default Home