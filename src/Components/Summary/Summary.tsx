import styles from "./summary.module.css";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../app/store";
import arrowLeft from "../../images/arrow-left.svg";
import arrowRight from "../../images/arrow-right.svg";
import loadingImage from "../../images/loader.svg";

function Summary() {
    const { histograms, loading, error } = useSelector((state: RootState) => state.search);
    const [startIndex, setStartIndex] = useState(0);
    const [visibleCount, setVisibleCount] = useState(10);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 1439px)");
        const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
            if (e.matches) {
                setVisibleCount(1);
            } else {
                setVisibleCount(8);
            }
        };

        handleChange(mediaQuery);
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, []);

    function formatDateSafe(dateStr: string): string {
        if (!dateStr) return "";

        const clean = dateStr.slice(0, 10);
        const [y, m, d] = clean.split("-");
        return `${d}.${m}.${y}`;
    }

    const summaryList = (() => {
        if (!histograms) return [];

        const [total, risks] = histograms.data;

        const sortedTotal = [...total.data].sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );

        const sortedRisks = [...risks.data].sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );

        return sortedTotal.map((tItem, index) => ({
            id: index,
            period: formatDateSafe(tItem.date),
            total: tItem.value,
            risks: sortedRisks[index]?.value ?? 0
        }));
    })();

    const nextSlide = () => {
        setStartIndex((prevIndex) => (prevIndex + 1) % summaryList.length);
    };

    const prevSlide = () => {
        setStartIndex((prevIndex) => (prevIndex - 1 + summaryList.length) % summaryList.length);
    };

    const safeVisibleCount = Math.min(visibleCount, summaryList.length);

    const visibleElements =
        summaryList.length > 0
            ? Array.from({ length: safeVisibleCount }, (_, i) => {
                  const idx = (startIndex + i) % summaryList.length;
                  return summaryList[idx];
              })
            : [];

    return ( 
        <div className={styles.summaryInfoBlock}>
            <button className={styles.arrowBtn} onClick={prevSlide}><img src={arrowLeft} alt="Влево" /></button>
            <div className={styles.summaryInfo}>
                <div className={styles.summaryElementInfo}>
                    <span className={styles.infoSpan}>Период</span>
                    <span className={styles.infoSpan}>Всего</span>
                    <span className={styles.infoSpan}>Риски</span>
                </div>

                {loading && (
                    <div className={styles.noData}>
                        <img src={loadingImage} className={styles.loading} />
                        Загружаем данные...
                    </div>
                )}

                {error && (
                    <div className={styles.noData}>
                        {error}
                    </div>
                )}
                
                {!loading && !error && summaryList.length > 0 && (
                    <ul className={styles.summaryList}>
                        {visibleElements.map((summaryElement) => (
                            <li key={summaryElement.id} className={styles.summaryElement}>
                                <span className={styles.elementSpan}>{summaryElement.period}</span>
                                <span className={styles.elementSpan}>{summaryElement.total}</span>
                                <span className={styles.elementSpan}>{summaryElement.risks}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <button className={styles.arrowBtn} onClick={nextSlide}><img src={arrowRight} alt="Вправо" /></button>
        </div>
    );
}

export default Summary;