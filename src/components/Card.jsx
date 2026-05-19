import cardStyles from "../assets/styles/card.module.css";

const Card = ({ icon, image, title, description }) => {
    return (
        <div className={cardStyles.card}>
            <div className={cardStyles.imageContainer}>
                <img src={image} alt={title} className={cardStyles.image} />
                <div className={cardStyles.iconWrapper}>
                    <i className={icon}></i>
                </div>
            </div>
            <div className={cardStyles.content}>
                <h4 className={cardStyles.title}>{title}</h4>
                <p className={cardStyles.description}>{description}</p>
                <span className={cardStyles.verMas}>Ver más →</span>
            </div>
        </div>
    );
};

export default Card;
