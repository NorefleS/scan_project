import styles from "./checkboxList.module.css";

interface CheckboxListProps {
    selected: string[];
    setSelected: React.Dispatch<React.SetStateAction<string[]>>;
}

function CheckboxList({selected, setSelected}: CheckboxListProps) {
    type Option = string;
    const options: Option[] = [
        "Признак максимальной полноты",
        "Упоминания в бизнес-контексте",
        "Главная роль в публикации",
        "Публикации только с риск-факторами",
        "Включать технические новости рынков",
        "Включать анонсы и календари",
        "Включать сводки новостей"
    ];

    const toggle = (option: string) => {
        setSelected((prev) => prev.includes(option) ? prev.filter((i) => i !== option) : [...prev, option]);
    };

    return (
        <div className={styles.listButtonBlock}>
            <ul className={styles.list}>
                {options.map((option) => {
                    const isChecked = selected.includes(option); 
                    return (
                        <label key={option} className={isChecked ? styles.searchSpan : styles.searchSpanNone}>
                            <input
                                type="checkbox"
                                checked={isChecked}
                                className={`${isChecked ? styles.checkboxSelected : styles.checkboxNone} ${styles.checkbox}`}
                                onChange={() => toggle(option)}
                            />
                            {option}
                        </label>
                    )})
                }
            </ul>
        </div>
    )
}

export default CheckboxList;