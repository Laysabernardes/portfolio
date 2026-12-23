import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import ThemeToggleButton from "../../components/shared/ThemeToggleButton";
import "./Admin.css";

const AdminLogin = () => {
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const destination = location.state?.from?.pathname || "/admin";

    useEffect(() => {
        const meta = document.querySelector('meta[name="robots"]');
        if (meta) meta.setAttribute("content", "noindex, nofollow");
        return () => {
            if (meta) meta.setAttribute("content", "index, follow");
        };
    }, []);

    useEffect(() => {
        if (isAuthenticated) {
            navigate(destination, { replace: true });
        }
    }, [isAuthenticated, navigate, destination]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!email.trim() || !password) {
            setError("Preencha seu e-mail e sua senha.");
            return;
        }

        setIsSubmitting(true);
        try {
            await login(email.trim(), password);
            navigate(destination, { replace: true });
        } catch (err) {
            const message =
                err.response?.data?.message ||
                "Não foi possível entrar. Verifique suas credenciais e a conexão com a API.";
            setError(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="admin-login-page">
            <div className="admin-login-aurora" aria-hidden="true">
                <span className="admin-aurora-blob admin-aurora-1" />
                <span className="admin-aurora-blob admin-aurora-2" />
            </div>

            <div className="admin-login-topbar">
                <Link to="/" className="admin-btn admin-btn-ghost">
                    ← Voltar ao Portfólio
                </Link>
                <ThemeToggleButton id="login-darkmode-toggle" />
            </div>

            <div className="admin-login-card">
                <div className="admin-card-accent-bar" aria-hidden="true" />

                <div className="admin-login-body">
                    <div className="admin-login-brand">
                        <div className="admin-star-brand">
                            <svg
                                className="admin-star-icon"
                                viewBox="0 0 32 32"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <span>Laysa</span>
                        </div>
                        <h1>Painel Admin</h1>
                        <p>Gerencie todo o conteúdo, projetos e tecnologias do seu portfólio.</p>
                    </div>

                    {error && (
                        <div className="admin-alert admin-alert-error" role="alert">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="admin-form" noValidate>
                        <div className="admin-field">
                            <label htmlFor="admin-email">E-mail</label>
                            <input
                                id="admin-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="seu@email.com"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="admin-field">
                            <label htmlFor="admin-password">Senha</label>
                            <div className="admin-password-wrapper">
                                <input
                                    id="admin-password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Digite sua senha"
                                    autoComplete="current-password"
                                    required
                                />
                                <button
                                    type="button"
                                    className="admin-password-toggle"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                                >
                                    {showPassword ? "Ocultar" : "Mostrar"}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="admin-btn admin-btn-primary admin-btn-full"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Entrando..." : "Entrar no Painel"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
