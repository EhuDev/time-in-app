

// Then TestUser.tsx
import { useAuth } from "../context/useAuth";

export const TestUser = () => {
    const { user } = useAuth();
    return <pre>{JSON.stringify(user, null, 2)}</pre>;
};
