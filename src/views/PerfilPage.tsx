
import { useAuth } from "../context/AuthContext";

export default function PerfilPage() {

    const { user, loading } = useAuth();

    if (loading) return <h1>Cargando...</h1>;

    return (
        <>
            {user ? (
                <h1>{user.email}</h1>
            ) : (
                <h1>No hay sesión</h1>
            )}
        </>
    );

};

