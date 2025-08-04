import { createContext } from "react";

export type Employee = {
    _id: string;
    fullName: string;
    employeeId: string;
};

export type AuthContextType = {
    user: Employee | null;
    login: (employee: Employee, token: string) => void;
    logout: () => void;
};

export const AuthContext = createContext<AuthContextType>({
    user: null,
    login: () => { },
    logout: () => { },
});
