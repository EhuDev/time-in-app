import { useEffect, useState, type ReactNode } from "react";
import { AuthContext, type Employee } from "./AuthContext";


export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<Employee | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem("employee");

        if (storedUser && storedUser !== "undefined") {
            try {
                setUser(JSON.parse(storedUser));
            } catch (err) {
                console.error("Error parsing localStorage:", err);
                setUser(null);
            }
        }
        setLoading(false);
    }, []);

    const login = (employee: Employee, token: string) => {
        if (!employee) {
            console.error("Login failed: userData is undefined");
            return;
        }
        localStorage.setItem("employee", JSON.stringify(employee));
        localStorage.setItem("token", token);
        setUser(employee);


    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("employee");
        setUser(null);
    };

    if (loading) return <div>Loading...</div>;

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
