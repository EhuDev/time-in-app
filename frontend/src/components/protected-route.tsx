import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { user } = useAuth();
    console.log("ProtectedRoute user:", user);

    if (user === undefined) {
        return <div>Loading...</div>; // Or spinner
    }

    if (!user) {
        return <Navigate to="/" />;
    }


    return <>{children}</>;
};
