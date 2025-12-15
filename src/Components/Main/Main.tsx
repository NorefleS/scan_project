import styles from "./main.module.css";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearSearch } from "../../app/features/searchSlice";
import Authorization from "../Authorization/Authorization";
import ProtectedRoute from "../ProtectedRoute";
import ProtectedRequestRoute from "../ProtectedRequestRoute";
import RequestData from "../RequestData/RequestData";
import Result from "../Result/Result";
import titleImage from "../../images/title-image.svg";
import manImage from "../../images/man.png"
import blueImage from "../../images/blue-image.png";
import Reasons from "../ReasonsBlock/Reasons";
import Rates from "../Rates/Rates";

interface MainProps {
    isAuthenticated: boolean;
}

function Main({
    isAuthenticated,
}: MainProps) {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleGoToRequestData = () => {
        dispatch(clearSearch());
        navigate("/requestdata");
    };

    return (
        <Routes>
            <Route 
                path="/"
                element={
                    <main className={styles.main}>
                        <div className={styles.titleBlock}>
                            <div className={styles.requestDataBlock}>
                                <h1 className={styles.title}>Сервис по поиску публикаций <br/> о компании <br/> по его ИНН</h1>
                                <p className={styles.titleInfo}>
                                    Комплексный анализ публикаций, получение данных в формате PDF на электронную почту.
                                </p>
                                <button
                                    onClick={handleGoToRequestData}
                                    className={`${isAuthenticated ? styles.requestBtn : styles.requestBtnNone}`}
                                    type="button">
                                        Запросить данные
                                </button>
                            </div>
                            <img className={styles.titleImage} src={titleImage} alt="Title image" />
                        </div>

                        <Reasons />

                        <div className={styles.imagesBlock}>
                            <img className={styles.manImage} src={manImage} alt="Man image" />
                            <img className={styles.blueImage} src={blueImage} alt="Blue image" />
                        </div>

                        <Rates isAuthenticated={isAuthenticated}/>
                    </main>   
                }
            />
            <Route path="/authorization" element={<Authorization />}/>
            <Route path="/requestdata" element={<ProtectedRoute><RequestData /></ProtectedRoute>}/>
            <Route path="/result" element={ <ProtectedRequestRoute><Result /></ProtectedRequestRoute>}/>
        </Routes>
    )
}

export default Main;