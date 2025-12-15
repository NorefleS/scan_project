import styles from "./result.module.css";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../app/store";
import Summary from "../Summary/Summary";
import DocumentList from "../DocumentList/DocumentList";
import resultImage from "../../images/result-image.svg";

function Result() {
    const { histograms } = useSelector((state: RootState) => state.search);
    
    const total = useMemo(() => {
        if (!histograms) return 0;

        const totalHistogram = histograms.data.find((item) => item.histogramType === "totalDocuments");

        if (!totalHistogram) return 0;

        return totalHistogram.data.reduce(
            (sum, point) => sum + point.value, 0);
    }, [histograms]);

    return (
        <main className={styles.main}>
            <div className={styles.result_title}>
                <div className={styles.titleBlock}>
                    <h2 className={styles.title_h2}>Ищем. Скоро <br/> будут результаты</h2>
                    <p className={styles.title_description}>Поиск может занять некоторое время, <br/> просим сохранять терпение.</p>
                </div>
                <div className={styles.imageBlock}>
                    <img className={styles.resultImage} src={resultImage} alt="Result image" />
                </div>
            </div>

            <div className={styles.generalSummary}>
                <h3 className={styles.title_h3}>Общая сводка</h3>
                <span className={styles.found}>Найдено {total} вариантов</span>
                <Summary />
            </div>

            <DocumentList />
        </main>
    )
}

export default Result;