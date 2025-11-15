import { useAuth } from "../store/auth";
import { Navigate } from "react-router-dom";


export default function PrivateRoute({ children }) {
const { user, loading } = useAuth();


if (loading) return <p>Loading...</p>;
if (!user) return <Navigate to="/login" replace />;


return children;
}