import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { RootState } from "../app/store";

interface ProtectedRequestRouteProps {
    children: React.ReactElement;
}

export default function ProtectedRequestRoute({ children }: ProtectedRequestRouteProps): React.ReactElement {
    const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
    const isRequestDone = useSelector((state: RootState) => state.search.isRequestDone);

    if (!isAuthenticated) {
        return <Navigate to="/authorization" replace />;
    }

    if (!isRequestDone) {
        return <Navigate to="/requestdata" replace />;
    }

    return children;
}