import { createSlice } from '@reduxjs/toolkit';
import { getAccessToken } from '../../api';

interface AuthState {
    isAuthenticated: boolean;
    userName: string;
}

const authState: AuthState = {
    isAuthenticated: Boolean(getAccessToken()),
    userName: 'Алексей А.',
};

const authSlice = createSlice({
    name: 'auth',
    initialState: authState,
    reducers: {
        loginAction(state) {
            state.isAuthenticated = true;
        },
        logoutAction(state) {
            state.isAuthenticated = false;
            localStorage.removeItem("accessToken");
            localStorage.removeItem("tokenExpire");
        },
    },
});

export const authReducer = authSlice.reducer;
export const { loginAction, logoutAction } = authSlice.actions;