import { createAsyncThunk } from "@reduxjs/toolkit";

const BASE_URL = "https://gateway.scan-interfax.ru/api/v1";

export interface LoginRequest {
    login: string;
    password: string;
}

export interface LoginResponse {
    accessToken: string;
    expire: string;
}

export type UiTonality = "Любая" | "Позитивная" | "Негативная";
export type ApiTonality = "any" | "positive" | "negative";

export const mapTonality: Record<UiTonality, ApiTonality> = {
    "Любая": "any",
    "Позитивная": "positive",
    "Негативная": "negative",
};

export interface FormData {
    inn: string;
    tonality: UiTonality;
    limit: number;
    startDate: Date | null;
    endDate: Date | null;
}

export interface FetchHistogramsRequest {
    issueDateInterval: {
        startDate: string | null;
        endDate: string | null;
    };
    searchContext: {
        targetSearchEntitiesContext: {
            targetSearchEntities: {
                type: string;
                sparkId: string | null;
                entityId: string | null;
                inn: string;
                maxFullness: boolean;
                inBusinessNews: boolean | null;
            }[];
            onlyMainRole: boolean;
            tonality: ApiTonality;
            onlyWithRiskFactors: boolean;
            riskFactors: {
                and: string[];
                or: string[];
                not: string[];
            };
            themes: {
                and: string[];
                or: string[];
                not: string[];
            };
        };
        themesFilter: {
            and: string[];
            or: string[];
            not: string[];
        };
    };
    searchArea: {
        includedSources: string[];
        excludedSources: string[];
        includedSourceGroups: string[];
        excludedSourceGroups: string[];
    };
    attributeFilters: {
        excludeTechNews: boolean;
        excludeAnnouncements: boolean;
        excludeDigests: boolean;
    };
    similarMode: string;
    limit: number;
    sortType: string;
    sortDirectionType: string;
    intervalType: string;
    histogramTypes: ("totalDocuments" | "riskFactors")[];
}

export interface HistogramPoint {
    date: string;
    value: number;
}

export interface FetchHistogramsResponse {
    data: {
        histogramType: "totalDocuments" | "riskFactors";
        data: HistogramPoint[];
    }[];
}

export interface ObjectSearchItem {
    encodedId: string;
    influence: number;
    similarCount: number;
}

export interface ObjectSearchResponse {
    items: ObjectSearchItem[];
}

export interface DocumentsRequest {
    ids: string[];
}

export interface ScanDoc {
    id: string;
    title: {
        text: string;
    };
    content: {
        markup: string;
    };
    issueDate: string;
    source: {
        name: string;
    };
    url: string;
    attributes: {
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
    image?: string;
}

export type DocumentsResponseItem = | { ok: ScanDoc } | { fail: { errorCode: string; errorMessage: string } };

export async function loginUser({ login, password }: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${BASE_URL}/account/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({ login, password }),
    });

    if (!response.ok) {
        throw new Error("Неправильный логин или пароль");
    }

    return await response.json();
}

export function getAccessToken(): string | null {
    const token = localStorage.getItem("accessToken");
    const expire = localStorage.getItem("tokenExpire");

    if (!token || !expire) return null;

    const expireDate = new Date(expire);
    const now = new Date();

    if (now >= expireDate) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("tokenExpire");
        return null;
    }

    return token;
}

export async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
    const token = getAccessToken();
    if (!token) {
        throw new Error("Требуется авторизация");
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            ...options.headers,
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error("Ошибка запроса");
    }

    return response.json();
}

export async function fetchAccountInfo() {
    return fetchWithAuth("/account/info");
}

export function generateDateRange(start: Date, end: Date): string[] {
    const result: string[] = [];
    const current = new Date(start);

    while (current <= end) {
        result.push(new Date(current).toISOString());
        current.setDate(current.getDate() + 1);
    }
    return result;
}

export async function fetchHistograms(body: FetchHistogramsRequest): Promise<FetchHistogramsResponse> {
    // Рабочий ИНН: 7710137066
    const response = await fetchWithAuth("/objectsearch/histograms", {
        method: "POST",
        body: JSON.stringify(body),
    });

    return response;
}

export const fetchHistogramsThunk = createAsyncThunk(
    "objectsearch/fetchHistograms",
    async (body: FetchHistogramsRequest, { rejectWithValue }) => {
        try {
            const response = await fetchHistograms(body);

            if (!response.data || response.data.length === 0) {
                return rejectWithValue("Данные по такому ИНН отсутствуют");
            }

            return response;
        } catch {
            return rejectWithValue("Не удалось загрузить данные гистограмм");
        }
    }
);

export async function fetchObjectSearch(body: FetchHistogramsRequest): Promise<ObjectSearchResponse> {
    return fetchWithAuth("/objectsearch", {
        method: "POST",
        body: JSON.stringify(body),
    });
}

export const fetchObjectSearchThunk = createAsyncThunk(
    "objectsearch",
    async (body: FetchHistogramsRequest, { rejectWithValue }) => {
        try {
            const response = await fetchObjectSearch(body);

            return response;
        } catch {
            return rejectWithValue("Не удалось загрузить документы");
        }
    }
)

export async function fetchDocuments(ids: string[]): Promise<DocumentsResponseItem[]> {
    return fetchWithAuth("/documents", {
        method: "POST",
        body: JSON.stringify({ ids }),
    });
}

export const fetchDocumentsThunk = createAsyncThunk<ScanDoc[],FetchHistogramsRequest> (
    "search/fetchDocumentsFlow",
    async (body, { rejectWithValue }) => {
        try {
            const search = await fetchObjectSearch(body);
            const ids = search.items.map(i => i.encodedId);

            if (!ids.length) {
                return rejectWithValue("Документы не найдены");
            }

            const chunks: string[][] = [];
            for (let i = 0; i < ids.length; i += 100) {
                chunks.push(ids.slice(i, i + 100));
            }

            const documentList: ScanDoc[] = [];

            for (const chunk of chunks) {
                const response = await fetchDocuments(chunk);

                response.forEach(item => {
                    if ("ok" in item) {
                        documentList.push(item.ok);
                    }
                });
            }

            return documentList;
        } catch {
            return rejectWithValue("Не удалось загрузить документы");
        }
    }
);