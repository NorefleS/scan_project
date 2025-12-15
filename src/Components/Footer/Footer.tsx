import styles from "./footer.module.css";
import footerLogo from "../../images/footer-logo.svg";

function Footer() {
    return (
        <footer className={styles.footer}>
            <img src={footerLogo} alt="Scan logo" />
            <div className={styles.infoBlock}>
                <div className={styles.info}>
                    <span className={styles.infoElement}>г. Москва, Цветной б-р, 40</span>
                    <a className={styles.infoElement} href="">+7 495 771 21 11</a>
                    <a className={styles.infoElement} href="">info@skan.ru</a>
                </div>

                <span className={styles.infoElement}>Copyright. 2022</span>
            </div>
        </footer>
    )
}

export default Footer;