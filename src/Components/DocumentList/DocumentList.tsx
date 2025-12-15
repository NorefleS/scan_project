import styles from "./documentList.module.css";
import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../app/store";
import Document from "../Document/Document";
import loadingImage from "../../images/loader.svg";

function DocumentList() {
    const documents = useSelector((state: RootState) => state.search.documents);
    const { loadingDocuments, errorDocuments } = useSelector((state: RootState) => state.search)
    const [visibleCards, setVisibleCards] = useState(10);

    const showMoreCards = () => {
        setVisibleCards((prev) => prev + 10);
    }

    return (
        <div className={styles.documentList}>
            <h3 className={styles.title_h3}>Список документов</h3>
            <div className={styles.documentBlock}>
                {errorDocuments ?
                    <div className={styles.loadingBlock}>
                        {errorDocuments}
                    </div> : 
                    loadingDocuments ? 
                        <div className={styles.loadingBlock}>
                            <img className={styles.loading} src={loadingImage}/>
                            Загружаем документы...
                        </div> :
                    documents.slice(0, visibleCards).map(document => (
                        <Document
                            key={document.id}
                            title={document.title.text}
                            date={document.issueDate}
                            source={document.source.name}
                            sourceUrl={document.url}
                            content={document.content.markup}
                            attributes={document.attributes}
                        />
                    ))
                }
            </div>

            {visibleCards < documents.length && (
                <button className={styles.showMoreBtn} onClick={showMoreCards}>
                    Показать больше
                </button>
            )}
        </div>
    )
}

export default DocumentList;