import styles from "./header.module.css";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../app/store";
import { logoutAction } from "../../app/features/authSlice";
import { Link } from "react-router-dom";
import { fetchAccountInfo } from "../../api";
import scanLogo from "../../images/scan-logo.svg";
import scanLogoWhite from "../../images/footer-logo.svg";
import burgerMenu from "../../images/burger-menu.svg";
import close from "../../images/close.svg";
import loginImage from "../../images/login-image.svg";
import userImage from "../../images/user-image.svg";
import loader from "../../images/loader.svg";

interface HeaderProps {
    isAuthenticated: boolean;
    userName: string;
}

function Header({
    isAuthenticated,
    userName,
}: HeaderProps) {
    const dispatch = useDispatch<AppDispatch>();

    const [showMenu, setShowMenu] = useState(false);
    const [usedCompanies, setUsedCompanies] = useState(0);
    const [companyLimit, setCompanyLimit] = useState(0);
    const [loading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        if (!isAuthenticated) return;

        async function loadInfo() {
            try {
                setLoading(true);
                setIsError(false);
                const data = await fetchAccountInfo();
                setUsedCompanies(data.eventFiltersInfo.usedCompanyCount);
                setCompanyLimit(data.eventFiltersInfo.companyLimit);
            } catch (err) {
                setIsError(true);
            } finally {
                setLoading(false);
            }
        }

        loadInfo();
    }, [isAuthenticated]);

    const handleShowMenu = () => {
        setShowMenu((prev) => (prev === showMenu ? !showMenu : showMenu));
    }

    return (
        <header className={`${styles.header} ${showMenu ? styles.burgerActive : styles.burgerInactive}`}>
            <img className={styles.scanLogo} src={showMenu ? scanLogoWhite : scanLogo} alt="Scan logo" />
            {showMenu && <div className={styles.burgerMenuBlock}>
                                <nav className={styles.burgerNavigation}>
                                    <ul className={styles.burgerList}>
                                        <Link className={styles.burgerListElement} to="/">
                                            <li >Главная</li>
                                        </Link>
                                        <Link className={styles.burgerListElement} to="/">Тарифы</Link>
                                        <Link className={styles.burgerListElement} to="/">FAQ</Link>
                                    </ul>
                                </nav>
                                
                                {isAuthenticated ? (
                                    <div className={styles.userBlockMobile}>
                                        <div className={styles.nameLogoutBtn}>
                                            <span className={styles.userName}>{userName}</span>
                                            <Link to="/">
                                                <button onClick={() => dispatch(logoutAction())} className={styles.logoutBtn}>Выйти</button>
                                            </Link>
                                        </div>
                                        <img src={userImage} alt="User image" />
                                    </div>
                                    ) : (
                                        <div className={styles.burgerBtnBlock}>
                                            <button className={styles.burgerRegistrationBtn}>Зарегистрироваться</button>
                                            <Link to="/authorization">
                                                <button onClick={handleShowMenu} className={styles.burgerLoginBtn}>Войти</button>
                                            </Link>
                                        </div>
                                    )
                                }
                            </div>}
            <nav className={styles.navigation}>
                <ul className={styles.list}>
                    <Link className={styles.link} to="/">Главная</Link>
                    <Link className={styles.link} to="/">Тарифы</Link>
                    <Link className={styles.link} to="/">FAQ</Link>
                </ul>
            </nav>
            
            <div className={styles.loginLogoutBlock}>
                {!isAuthenticated && <button className={styles.burgerMenuBtn} onClick={handleShowMenu}>
                    <img className={showMenu ? styles.burgerMenuBtnActive : styles.burgerMenuBtnInactive} src={showMenu ? close : burgerMenu} alt="Menu" />
                </button>}
                {!isAuthenticated ? (
                    <div className={styles.registrationBlock}>
                        <button className={styles.registrationBtn}>Зарегистрироваться</button>
                        <img src={loginImage} alt="" />
                        <Link to="/authorization">
                            <button className={styles.loginBtn}>Войти</button>
                        </Link>
                    </div>
                ) : (
                    <div className={styles.loginBlock}>
                        <div className={styles.counterCompaniesBlock}>
                            {isError ?
                                <span className={styles.error}>Ошибка получения информации об аккаунте</span> : 
                                loading ? <img className={styles.loading} src={loader} alt="Loading" /> : 
                            <div>
                                <div className={styles.companiesBlock}>
                                    <span className={styles.companiesSpan}>Использовано компаний</span>
                                    <span className={styles.usedCompaniesSpan}>{usedCompanies}</span>
                                </div>
                                <div className={styles.countersBlock}>
                                    <span className={styles.companiesSpan}>Лимит по компаниям</span>
                                    <span className={styles.companyLimitSpan}>{companyLimit}</span>
                                </div>
                            </div>
                            }
                        </div>
                        
                        <button className={styles.burgerMenuBtn} onClick={handleShowMenu}>
                            <img className={showMenu ? styles.burgerMenuBtnActive : styles.burgerMenuBtnInactive} src={showMenu ? close : burgerMenu} alt="Menu" />
                        </button>

                        <div className={styles.userBlock}>
                            {!isAuthenticated && <button className={styles.burgerMenuBtn} onClick={handleShowMenu}>
                                <img className={showMenu ? styles.burgerMenuBtnActive : styles.burgerMenuBtnInactive} src={showMenu ? close : burgerMenu} alt="Menu" />
                            </button>}
                            <div className={styles.nameLogoutBtn}>
                                <span className={styles.userName}>{userName}</span>
                                <Link to="/">
                                    <button onClick={() => dispatch(logoutAction())} className={styles.logoutBtn}>Выйти</button>
                                </Link>
                            </div>
                            <img src={userImage} alt="User image" />
                        </div>
                    </div>
                )}    
            </div>
        </header>
    )
}

export default Header;