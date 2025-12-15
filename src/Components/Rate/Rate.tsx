import styles from "./rate.module.css"

interface RateProps {
    isAuthenticated: boolean;
    title_h3: string;
    title_description: string;
    currentRate?: React.ReactNode;
    image: string;
    price: string;
    discount: string;
    price_description: string;
    rate_description: string[];
    buttonText: string;
}

function Rate({
    isAuthenticated,
    title_h3,
    title_description,
    currentRate,
    image,
    price,
    discount,
    price_description,
    rate_description,
    buttonText
}: RateProps) {
    return (
        <div className={styles.rate}>
            <div className={styles.titleImageBlock}>
                <div className={styles.titleRate}>
                    <h3 className={styles.title_h3}>{title_h3}</h3>
                    <span className={styles.description}>{title_description}</span>
                </div>
                <img className={styles.beginnerImage} src={image} alt="" />
            </div>
                        
            <div className={styles.rateInfoBlock}>
                {currentRate}
                <div className={styles.amountBlock}>
                    <div className={styles.amount}>
                        <span className={styles.price}>{price} ₽</span>
                        <span className={styles.discount}>{discount} ₽</span>
                    </div>
                    <span className={styles.description}>{price_description}</span>
                </div>

                <div className={styles.infoBlock}>
                    <span className={styles.infoDescription}>В тариф входит:</span>
                    <ul className={styles.rateList}>
                        {rate_description.map((item, index) => (
                            <li key={index} className={`${styles.li} ${styles.description}`}>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <button className={`${styles.rateBtn} ${isAuthenticated ? styles.rateBtnLogin : styles.rateBtnLogout}`}>
                    {buttonText}
                </button>
            </div>
        </div>
    )
}

export default Rate;