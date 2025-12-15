import "./App.css";
import { useEffect } from "react";
import { getAccessToken } from "./api";
import { RootState, AppDispatch } from "./app/store";
import { useDispatch, useSelector } from "react-redux";
import { loginAction } from "./app/features/authSlice";
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import Main from "./Components/Main/Main";

function App() {
    const dispatch = useDispatch<AppDispatch>();
    const { isAuthenticated, userName } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        const token = getAccessToken();
        if (token) {
            dispatch(loginAction());
        }
    }, [dispatch]);

    return (
        <div className="App">
            <Header isAuthenticated={isAuthenticated} userName={userName} />
            <Main isAuthenticated={isAuthenticated} />
            <Footer />
        </div>
    );
}

export default App;
