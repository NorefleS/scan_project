import styles from "./rates.module.css";
import Rate from "../Rate/Rate";
import beginnerImage from "../../images/beginner.svg"
import proImage from "../../images/pro.svg";
import businessImage from "../../images/business.svg" 

interface RatesProps {
    isAuthenticated: boolean;
}

function Rates({isAuthenticated}: RatesProps) {
    const rates = [
        {
            title_h3: "Beginner",
            title_description: "Для небольшого исследования",
            currentRate: <span className={`${styles.currentRate} ${isAuthenticated ? styles.currentRateActive : styles.currentRateInactive}`}>Текущий тариф</span>,
            image: beginnerImage,
            price: "799 ₽",
            discount: "1 200 ₽",
            price_description: "или 150 ₽/мес. при рассрочке на 24 мес.",
            rate_description: ["Безлимитная история запросов", "Безопасная сделка", "Поддержка 24/7"],
            buttonText: isAuthenticated ? "Перейти в личный кабинет" : "Подробнее"
        },
        {
            title_h3: "Pro",
            title_description: "Для HR и фрилансеров",
            image: proImage,
            price: "1 299 ₽",
            discount: "2 600 ₽",
            price_description: "или 279 ₽/мес. при рассрочке на 24 мес.",
            rate_description: ["Все пункты тарифа Beginner", "Экспорт истории", "Рекомендации по приоритетам"],
            buttonText: "Подробнее"
        },
        {
            title_h3: "Business",
            title_description: "Для корпоративных клиентов",
            image: businessImage,
            price: "2 379 ₽",
            discount: "3 700 ₽",
            price_description: "",
            rate_description: ["Все пункты тарифа Pro", "Безлимитное количество запросов", "Приоритетная поддержка"],
            buttonText: "Подробнее"
        }
    ]

    return (
        <div className={styles.rateTitleImageBlock}>
            <h2 className={styles.title_h2}>Наши тарифы</h2>
            <div className={styles.ratesBlockFlex}>
                <div className={styles.ratesBlock}>
                    <Rate
                        isAuthenticated={isAuthenticated}
                        title_h3={rates[0].title_h3}
                        title_description={rates[0].title_description}
                        currentRate={rates[0].currentRate}
                        image={rates[0].image}
                        price={rates[0].price}
                        discount={rates[0].discount}
                        price_description={rates[0].price_description}
                        rate_description={rates[0].rate_description}
                        buttonText={rates[0].buttonText}
                    />
                    <Rate
                        isAuthenticated={isAuthenticated}
                        title_h3={rates[1].title_h3}
                        title_description={rates[1].title_description}
                        image={rates[1].image}
                        price={rates[1].price}
                        discount={rates[1].discount}
                        price_description={rates[1].price_description}
                        rate_description={rates[1].rate_description}
                        buttonText={rates[1].buttonText}
                    />
                    <Rate
                        isAuthenticated={isAuthenticated}
                        title_h3={rates[2].title_h3}
                        title_description={rates[2].title_description}
                        image={rates[2].image}
                        price={rates[2].price}
                        discount={rates[2].discount}
                        price_description={rates[2].price_description}
                        rate_description={rates[2].rate_description}
                        buttonText={rates[2].buttonText}
                    />
                </div>
            </div>
        </div>
    )
}

export default Rates;