import styles from "./authorization.module.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../app/store";
import { loginAction } from "../../app/features/authSlice";
import { loginUser } from "../../api";
import authorizationImage from "../../images/authorization-image.svg";
import lockImage from "../../images/lock-image.svg";
import googleImage from "../../images/google-image.svg";
import facebookImage from "../../images/facebook-image.svg";
import yandexImage from "../../images/yandex-image.svg";

function Authorization() {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const [loginValue, setLoginValue] = useState("");
    const [passwordValue, setPasswordValue] = useState("");
    const [error, setError] = useState("");

    const handleOnChangeLogin = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLoginValue(e.target.value);
    }

    const handleOnChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPasswordValue(e.target.value);
    }

    const handleSubmit = async () => {
        try {
            const response = await loginUser({login: loginValue, password: passwordValue});
            localStorage.setItem("accessToken", response.accessToken);
            localStorage.setItem("tokenExpire", response.expire);
            dispatch(loginAction());
            navigate("/");
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            }
            
        }
    };

    return (
        <main className={styles.main}>
            <div className={styles.authorizationBlock}>
                <h1 className={styles.authorization_h1}>Для оформления подписки на тариф, необходимо авторизоваться.</h1>
                
                <div className={styles.authorization}>
                    <img className={styles.lock} src={lockImage} alt="Lock image" />
                                
                    <div className={styles.buttonsBlock}>
                        <button className={`${styles.loginBtn}`} type="button">Войти</button>
                        <button className={`${styles.registrationBtn}`} type="button">Зарегистрироваться</button>
                    </div>

                    <form className={styles.form} action="">
                        <div className={styles.labelBlock}>
                            <label className={styles.label} htmlFor="login">Логин или номер телефона:</label>
                            <input
                                value={loginValue}
                                onChange={handleOnChangeLogin}
                                className={styles.inputLabel}
                                type="text"
                                id="login"
                                name="login"
                                required
                            />
                            <span className={`${styles.errorMessege}`}>
                                {error}
                            </span>
                        </div>
                                    
                        <div className={styles.labelBlock}>
                            <label className={styles.label} htmlFor="password">Пароль:</label>
                            <input
                                value={passwordValue}
                                onChange={handleOnChangePassword}
                                className={styles.inputLabel}
                                type="password"
                                id="password"
                                name="password"
                                required
                            />
                            <span className={`${styles.errorMessege}`}>
                                {error}
                            </span>
                        </div>

                        <button
                            disabled={loginValue && passwordValue ? false : true}
                            onClick={handleSubmit}
                            className={`${styles.formBtn} ${loginValue && passwordValue ? styles.activeFormBtn : styles.inactiveFormBtn}`}
                            type="button">
                                Войти
                        </button>
                        <button className={styles.recoverPasswordBtn} type="button">Восстановить пароль</button>
                    </form>

                    <div className={styles.anotherLogin}>
                        <span className={styles.label}>Войти через:</span>
                        <div className={styles.anotherServices}>
                            <button className={styles.serviceBtn} type="button"><img src={googleImage} alt="Google logo" /></button>
                            <button className={styles.serviceBtn} type="button"><img src={facebookImage} alt="Facebook logo" /></button>
                            <button className={styles.serviceBtn} type="button"><img src={yandexImage} alt="Yandex logo" /></button>
                        </div>
                    </div>
                </div>

                <img className={styles.authorizationImage} src={authorizationImage} alt="Authorization image" />
            </div>
        </main>
    )
}

export default Authorization;