import styleAbout from "../assets/styles/styleAbout.module.css";
import cardStyles from "../assets/styles/card.module.css";
import background from "../assets/fondo2.jpeg";
import Card from "../components/Card";
import img01 from "../assets/recursos/01.jpeg";
import img02 from "../assets/recursos/about.jpeg";
import img03 from "../assets/recursos/WhatsApp Image 2026-05-18 at 9.17.48 AM (2).jpeg";
import img04 from "../assets/hero.png";

const About = () => {
    const servicios = [
        { icon: "fa-solid fa-chart-line", image: img01, title: "Marketing Digital", description: "Estrategias personalizadas para aumentar tu presencia online." },
        { icon: "fa-solid fa-pen-fancy", image: img02, title: "Branding", description: "Construimos una identidad de marca única y memorable." },
        { icon: "fa-solid fa-code", image: img03, title: "Desarrollo Web", description: "Sitios web modernos, rápidos y optimizados para conversión." },
        { icon: "fa-solid fa-magnifying-glass-chart", image: img04, title: "SEO", description: "Posiciona tu negocio en los primeros resultados de búsqueda." },
        { icon: "fa-solid fa-bullhorn", image: img01, title: "Publicidad Digital", description: "Campañas pagadas en redes sociales y Google Ads." },
        { icon: "fa-solid fa-envelope", image: img02, title: "Email Marketing", description: "Automatización de correos para nutrir y convertir leads." },
        { icon: "fa-solid fa-robot", image: img03, title: "Automatización", description: "Optimiza procesos con herramientas de automatización inteligente." },
        { icon: "fa-solid fa-chart-pie", image: img04, title: "Analítica Web", description: "Datos y métricas para tomar decisiones informadas." },
        { icon: "fa-solid fa-camera", image: img01, title: "Content Marketing", description: "Creación de contenido visual y escrito de alto impacto." },
        { icon: "fa-solid fa-handshake", image: img02, title: "Consultoría", description: "Asesoría estratégica para escalar tu negocio al siguiente nivel." },
    ];

    return (
        <div className={styleAbout.container}>
            <div className={styleAbout.head}>
                <section className={styleAbout.section1}>
                    <div className={styleAbout.headInfo}>
                        <h5 className={styleAbout.title}>SERVICIOS</h5>
                        <h2 className={styleAbout.info1}>Soluciones digitales <span>que generan resultados</span></h2> <hr />
                        <p className={styleAbout.info2}>Ofrecemos soluciones completas de marketing digital adaptadas a cada negocio para escalar, automatizar y dominar su mercado</p>
                    </div>
                    <div className={styleAbout.services}>
                        <div className={styleAbout.serviceItem}><i className="fa-solid fa-rocket fa-lg"></i>
                            <span>
                                <h3>250+</h3> 
                                <h4>Proyectos Exitosos</h4>
                            </span>
                        </div>
                        <div className={styleAbout.serviceItem}><i className="fa-solid fa-user fa-lg"></i>
                            <span>
                                <h3>50+</h3> 
                                <h4>Clientes Felices</h4>
                            </span>
                        </div>
                        <div className={styleAbout.serviceItem}><i className="fa-solid fa-money-bill fa-lg"></i>
                            <span>
                                <h3>35M</h3> 
                                <h4>En Ingresos Generales</h4>
                            </span>
                        </div>
                        <div><i className="fa-solid fa-globe fa-lg"></i>
                            <span>
                                <h3>7</h3> 
                                <h4>Años de Experiencia</h4>
                            </span>
                        </div>
                    </div>
                </section>
            
            </div>
            <section className={styleAbout.section2}>
                
                <div className={cardStyles.grid}>
                    {servicios.map((servicio, index) => (
                        <Card key={index} {...servicio} />
                    ))}
                </div>
           

            </section>

             <section className={styleAbout.sectionAgendar}>
                <div className={styleAbout.cardAgendar}>
                    <i className={`${styleAbout.icon} fa-solid fa-rocket fa-2x`}></i> 
                    <div className={styleAbout.cardInfo}>
                        <h4>¿Listo para llevar tu negocio al siguiente nivel?</h4>
                        <p>Agenda una reunion gratuita y descubre como podemos ayudarte a crecer</p>
                    </div>
                    <div className={styleAbout.buttons}>
                        <button className={`${styleAbout.button} ${styleAbout.button1}`}> <i class="fa-regular fa-calendar fa-lg"></i>AGENDAR REUNION</button>
                        <button className={`${styleAbout.button} ${styleAbout.button2}`}> EXPLORAR SERVICIOS</button>
                    </div>
                </div>
             </section> 
            
                
                
        </div>
    )
}

export default About
