import styles from "./reasons.module.css";
import { useState, useEffect } from "react";
import arrowLeft from "../../images/arrow-left.svg";
import arrowRight from "../../images/arrow-right.svg";
import timeImage from "../../images/time.svg";
import searchImage from "../../images/search.svg";
import shieldImage from "../../images/shield.svg";

function Reasons() {
    const cards = [
        {
            id: 1,
            image: timeImage,
            text: "Высокая и оперативная скорость обработки заявки",
        },
        {
            id: 2,
            image: searchImage,
            text: "Огромная комплексная база данных, обеспечивающая объективный ответ на запрос",
        },
        {
            id: 3,
            image: shieldImage,
            text: "Защита конфиденциальных сведений, не подлежащих разглашению по федеральному законодательству",
        },
        {
            id: 4,
            image: searchImage,
            text: "Огромная комплексная база данных, обеспечивающая объективный ответ на запрос",
        }
    ];

    const [startIndex, setStartIndex] = useState(0);
    const [visibleCount, setVisibleCount] = useState(3);
    
    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 1024px)");

        const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
            if (e.matches) {
                setVisibleCount(1);
            } else {
                setVisibleCount(3);
            }
        };

        handleChange(mediaQuery);
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, []);
    
    const nextSlide = () => {
        startIndex < cards.length - visibleCount ? setStartIndex(startIndex + 1) : setStartIndex(0);
    };

    const prevSlide = () => {
        startIndex > 0 ? setStartIndex(startIndex - 1) : setStartIndex(cards.length - visibleCount);
    };

    return (
        <div className={styles.reasonsBlock}>
            <h2 className={styles.title_h2}>Почему именно мы</h2>

            <div className={styles.cardsBlockFlex}>
                <div className={styles.cardsArrowBlock}>
                    <button className={styles.arrowBtn} onClick={prevSlide}><img src={arrowLeft} alt="Влево" /></button>
                    <div className={styles.cards}>
                        {cards.slice(startIndex, startIndex + visibleCount).map((card) => (
                            <div key={card.id} className={styles.card}>
                                <img src={card.image} alt="" />
                                <p className={styles.cardDescription}>{card.text}</p>
                            </div>
                        ))}
                    </div>
                    <button className={styles.arrowBtn} onClick={nextSlide}><img src={arrowRight} alt="Вправо" /></button>
                </div>
            </div>
        </div>
    )
}

export default Reasons;