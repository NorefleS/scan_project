import styles from "./document.module.css"

interface Attributes {
    isTechNews: boolean;
    isAnnouncement: boolean;
    isDigest: boolean;
    influence: number;
    wordCount: number;
    coverage: {
        value: number;
        state: string;
    };
};

export interface DocumentProps {
    id?: string;
    title: string;
    image?: string;
    date: string;
    source: string;
    sourceUrl: string;
    content: string;
    attributes: Attributes;
};

function Document({title, date, source, sourceUrl, content, attributes}: DocumentProps) {
    let tagText = "Новости";

    if (attributes.isTechNews) {
        tagText = "Технические новости";
    } else if (attributes.isAnnouncement) {
        tagText = "Анонсы и события";
    } else if (attributes.isDigest) {
        tagText = "Сводки новостей";
    }

    function normalizeImageUrl(url: string): string {
        if (url.startsWith("//")) {
            return "https:" + url;
        }
        if (url.startsWith("/")) {
            return "https://scan-interfax.ru" + url;
        }
        return url;
    }

    function getImageFromMarkup(markup: string): string | null {
        const parser = new DOMParser();
        const doc = parser.parseFromString(markup, "text/html");
        const img = doc.querySelector("img");

        if (img) {
            const src =
                img.getAttribute("data-src") ||
                img.getAttribute("data-original") ||
                img.getAttribute("data-lazy-src") ||
                img.getAttribute("src");

            if (src && src !== "about:blank") {
                return normalizeImageUrl(src);
            }
        }

        const source = doc.querySelector("picture source");
        if (source) {
            const srcset = source.getAttribute("srcset");
            if (srcset) {
                return normalizeImageUrl(srcset.split(" ")[0]);
            }
        }

        const bg = doc.querySelector('[style*="background-image"]');
        if (bg) {
            const match = bg.getAttribute("style")?.match(/url\(["']?(.*?)["']?\)/);
            if (match?.[1]) {
                return normalizeImageUrl(match[1]);
            }
        }

        return null;
    }

    function decodeHtmlEntities(text: string): string {
        const textarea = document.createElement("textarea");
        textarea.innerHTML = text;
        return textarea.value;
    }

    function getTextFromMarkup(markup: string): string {
        const decoded = decodeHtmlEntities(markup);
        const parser = new DOMParser();
        const doc = parser.parseFromString(decoded, "text/html");
        const text = doc.body.textContent || "";

        return text.replace(/\s+/g, " ").trim();
    }

    function truncateTextByWords(text: string, maxWords: number): string {
        const words = text.split(/\s+/);

        if (words.length <= maxWords) {
            return text;
        }

        return words.slice(0, maxWords).join(" ") + "...";
    }

    const imageUrl = getImageFromMarkup(content);
    const cleanText = getTextFromMarkup(content);
    const maxWords = imageUrl ? 100 : 150;
    const previewText = truncateTextByWords(cleanText, maxWords);

    return (
        <div className={styles.document}>
            <div>
                <span className={styles.documentSpan}>{new Date(date).toLocaleDateString()}</span>
                <a href={sourceUrl} className={styles.documentSpan} target="_blank">{source}</a>   
                <h4 className={styles.title_h4}>{title}</h4>
                <p className={styles.tag}>{tagText}</p>
                {imageUrl && (<img className={styles.documentImage} src={imageUrl} alt="" />)}
                <p className={styles.documentInfo}>{previewText}</p>
            </div>  
            <div className={styles.buttonBlock}>
                <a className={styles.documentBtn} href={sourceUrl} target="_blank" >Читать в источнике</a>
                <span className={styles.documentSpan}>{attributes.wordCount.toLocaleString("ru-RU")} слов</span>
            </div>
            
        </div>
    )
}

export default Document;