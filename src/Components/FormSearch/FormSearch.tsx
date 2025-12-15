import styles from "./formSearch.module.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.module.css";
import { FormData, UiTonality } from "../../api";

interface FormSearchProps {
    formData: FormData;
    setFormData: React.Dispatch<React.SetStateAction<FormData>>;
    errorSpan: {
        inn: string;
        limit: string;
        dates: string;
    };
}

function FormSearch({formData, setFormData, errorSpan}: FormSearchProps) {
    return (
        <form className={styles.form} action="">
            <div className={styles.labelBlock}>
                <label className={styles.searchSpan}htmlFor="">ИНН компании*</label>
                <input
                    className={styles.labelInput}
                    value={formData.inn}
                    onChange={(e) => setFormData((prev) => ({ ...prev, inn: e.target.value }))}
                    type="text"
                    placeholder="10 цифр"/>
                <span className={`${styles.errorMessege} ${errorSpan.inn ? "" : styles.errorMessageNone}`}>{errorSpan.inn}</span>
            </div>
                            
            <div className={styles.labelBlock}>
                <label className={styles.searchSpan} htmlFor="">Тональность</label>
                <select
                    className={styles.labelInput}
                    value={formData.tonality}
                    onChange={(e) =>
                        setFormData((prev) => ({
                            ...prev,
                            tonality: e.target.value as UiTonality
                        }))
                    }
                >
                    <option value="Любая">Любая</option>
                    <option value="Позитивная">Позитивная</option>
                    <option value="Негативная">Негативная</option>
                </select>
            </div>

            <div className={styles.labelBlock}>
                <label className={styles.searchSpan} htmlFor="">Количество документов в выдаче*</label>
                <input
                    className={styles.labelInput}
                    onChange={(e) => setFormData((prev) => ({ ...prev, limit: Number(e.target.value) }))}
                    type="text"
                    placeholder="От 1 до 1000"/>
                <span className={`${styles.errorMessege} ${errorSpan.limit ? "" : styles.errorMessageNone}`}>{errorSpan.limit}</span>
            </div>

            <div className={styles.labelBlock}>
                <label className={styles.searchSpan}>Диапазон поиска*</label>
                <div className={styles.labelInputBlock}>
                    <div className={styles.inputWithArrow}>
                        <DatePicker
                            selected={formData.startDate}
                            onChange={(date) => setFormData((prev) => ({ ...prev, startDate: date }))}
                            placeholderText="Дата начала"
                            dateFormat="dd.MM.yyyy"
                            customInput={<input className={styles.datePickerInput} />}
                        />
                    </div>
                    <div className={styles.inputWithArrow}>
                        <DatePicker
                            selected={formData.endDate}
                            onChange={(date) => setFormData((prev) => ({ ...prev, endDate: date }))}
                            placeholderText="Дата конца"
                            dateFormat="dd.MM.yyyy"
                            customInput={<input className={styles.datePickerInput} />}
                        />
                    </div>
                </div>
                <span className={`${styles.errorMessege} ${errorSpan.dates ? "" : styles.errorMessageNone}`}>{errorSpan.dates}</span>
            </div>
        </form>
    )
}

export default FormSearch;