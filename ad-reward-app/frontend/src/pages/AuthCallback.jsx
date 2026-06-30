import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      login(token);
      navigate("/dashboard", { replace: true });
    } else {
      navigate("/login?error=no_token", { replace: true });
    }
  }, []);

  return (
    <div className="page-center">
      <div className="spinner" />
      <p style={{ marginTop: "1rem", color: "#94a3b8" }}>Signing you in...</p>
    </div>
  );
}