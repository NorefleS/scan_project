import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { fetchHistogramsThunk, fetchDocumentsThunk, ScanDoc } from "../../api";

export interface HistogramPoint {
    date: string;
    value: number;
}

export interface HistogramItem {
    data: HistogramPoint[];
    histogramType: "totalDocuments" | "riskFactors";
}

export interface HistogramsResponse {
    data: HistogramItem[];
}

interface SearchState {
    histograms: HistogramsResponse | null;
    documents: ScanDoc[];
    isRequestDone: boolean,
    loading: boolean;
    error: string | null;
    loadingDocuments: boolean;
    errorDocuments: string | null;
}

const savedHistograms = localStorage.getItem("histograms");

const initialState: SearchState = {
    histograms: savedHistograms ? JSON.parse(savedHistograms) : null,
    documents: [],
    isRequestDone: false,
    loading: false,
    error: null,
    loadingDocuments: false,
    errorDocuments: null,
};

const searchSlice = createSlice({
    name: "search",
    initialState,
    reducers: {
        clearSearch(state) {
            state.histograms = null;
            state.error = null;
            state.isRequestDone = false;
            state.errorDocuments = null;
        },
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchHistogramsThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchHistogramsThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.histograms = action.payload;
            state.isRequestDone = true;
            localStorage.setItem("histograms", JSON.stringify(action.payload));
            localStorage.setItem("isRequestDone", "true");
        })
        .addCase(fetchHistogramsThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
            state.histograms = null;
            state.isRequestDone = true;
        })
        .addCase(fetchDocumentsThunk.pending, (state) => {
            state.loadingDocuments = true;
        })
        .addCase(fetchDocumentsThunk.fulfilled, (state, action) => {
            state.loadingDocuments = false;
            state.documents = action.payload;
            state.isRequestDone = true;
        })
        .addCase(fetchDocumentsThunk.rejected, (state, action) => {
            state.loadingDocuments = false;
            state.errorDocuments = action.payload as string;
        });
    }
});

export const { clearSearch } = searchSlice.actions;
export const searchReducer = searchSlice.reducer;