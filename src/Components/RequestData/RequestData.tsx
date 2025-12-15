import styles from "./requestdata.module.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../app/store"
import {
    fetchHistogramsThunk,
    fetchDocumentsThunk,
    FormData,
    mapTonality,
    FetchHistogramsRequest
} from "../../api";
import { clearSearch } from "../../app/features/searchSlice";
import FormSearch from "../FormSearch/FormSearch";
import CheckboxList from "../CheckboxList/CheckboxList";
import documentImage from "../../images/document-image.svg";
import foldersImage from "../../images/folders-image.svg";
import requestdataImage from "../../images/requestdata-image.svg";

function RequestData() {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const { isRequestDone } = useSelector((s: RootState) => s.search);
    const [isFilled, setIsFilled] = useState(false);

    const [formData, setFormData] = useState<FormData>({
        inn: "",
        tonality: "Любая",
        limit: 0,
        startDate: null,
        endDate: null,
    });

    const [errorSpan, setErrorSpan] = useState({
        inn: "",
        limit: "",
        dates: "",
    });

    useEffect(() => {
        dispatch(clearSearch());
    }, []);

    useEffect(() => {
        if (isRequestDone) {
            navigate("/result");
        }
    }, [isRequestDone]);

    useEffect(() => {
        const filled =
            formData.inn.trim() !== "" &&
            formData.limit !== 0 &&
            formData.startDate !== null &&
            formData.endDate !== null;
            
        setIsFilled(filled);
    }, [formData]);

    const validateForm = () => {
        const newErrors = { inn: "", limit: "", dates: "" };
        let valid = true;

        if (!/^\d+$/.test(formData.inn)) {
            newErrors.inn = "Только цифры";
            valid = false;
        } else if (!/^\d{10}$/.test(formData.inn)) {
            newErrors.inn = "Должно быть 10 цифр";
            valid = false;
        }

        if (!(formData.limit >= 1 && formData.limit <= 1000)) {
            newErrors.limit = "От 1 до 1000";
            valid = false;
        }

        if (formData.startDate!.getTime() === formData.endDate!.getTime()) {
            newErrors.dates = "Даты не могут совпадать";
            valid = false;
        } else if (formData.startDate! > formData.endDate!) {
            newErrors.dates = "Дата начала позже даты конца";
            valid = false;
        }

        setErrorSpan(newErrors);
        return valid;
    };

    const formatScanDate = (date: Date | null): string | null => {
        if (!date) return null;
    
        const pad = (number: number) => number.toString().padStart(2, "0");
    
        return (
            date.getFullYear() +
            "-" +
            pad(date.getMonth() + 1) +
            "-" +
            pad(date.getDate()) +
            "T00:00:00+03:00"
        );
    };

    const [checkboxes, setCheckboxes] = useState<string[]>([]);

    const handleSearch = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (!validateForm()) return;

        const requestBody: FetchHistogramsRequest = {
            issueDateInterval: {
                startDate: formatScanDate(formData.startDate),
                endDate: formatScanDate(formData.endDate),
            },
            searchContext: {
                targetSearchEntitiesContext: {
                    targetSearchEntities: [
                        {
                            type: "company",
                            sparkId: null,
                            entityId: null,
                            inn: formData.inn,
                            maxFullness: true,
                            inBusinessNews: null
                        }
                    ],
                    onlyMainRole: true,
                    tonality: mapTonality[formData.tonality],
                    onlyWithRiskFactors: false,
                    riskFactors: {
                        and: [],
                        or: [],
                        not: []
                    },
                    themes: {
                        and: [],
                        or: [],
                        not: []
                    }
                },
                themesFilter: {
                    and: [],
                    or: [],
                    not: []
                }
            },
            searchArea: {
                includedSources: [],
                excludedSources: [],
                includedSourceGroups: [],
                excludedSourceGroups: []
            },
            attributeFilters: {
                excludeTechNews: true,
                excludeAnnouncements: true,
                excludeDigests: true
            },          
            similarMode: "duplicates",
            limit: formData.limit,
            sortType: "sourceInfluence",
            sortDirectionType: "desc",
            intervalType: "day",
            histogramTypes: ["totalDocuments", "riskFactors"]
        };  
        dispatch(fetchHistogramsThunk(requestBody));
        dispatch(fetchDocumentsThunk(requestBody));
    };

    return (
        <main className={styles.main}>
            <div className={styles.requestdataBlock}>
                <div className={styles.requestdataInfo}>
                    <h2 className={styles.requestdata_h2}>Найдите необходимые данные в пару кликов.</h2>
                    <p className={styles.requestdata_description}>Задайте параметры поиска. <br/> Чем больше заполните, тем точнее поиск</p>
                    <img className={styles.documentImage} src={documentImage} alt="Document image" />
                    <img className={styles.foldersImage} src={foldersImage} alt="Folders image" />
                </div>
                
                <div className={styles.searchImageBlock}>
                    <div className={styles.searchBlock}>
                        <div className={styles.search}>
                            <FormSearch formData={formData} setFormData={setFormData} errorSpan={errorSpan}/>
                            <CheckboxList selected={checkboxes} setSelected={setCheckboxes} />
                            <div className={styles.searchBtnBlock}>
                                <button
                                    disabled={!isFilled}
                                    className={`${styles.searchBtn} ${isFilled ? styles.searchBtnActive : styles.searchBtnDisabled}`}
                                    onClick={handleSearch}
                                    type="button">
                                        Поиск
                                </button>
                                <span className={styles.warningSpan}>* Обязательные к заполнению поля</span>
                            </div>
                        </div>
                    </div>
                    <img className={styles.requestdataImage} src={requestdataImage} alt="RequestData image" />
                </div>
            </div>
        </main>
    )
}

export default RequestData;