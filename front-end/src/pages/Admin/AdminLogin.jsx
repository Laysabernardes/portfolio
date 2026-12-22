import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { logoLight, logoDark } from "../../assets/images";
import ThemeToggleButton from "../../components/shared/ThemeToggleButton";
import "./Admin.css";

const AdminLogin = () => {
    const { login, isAuthenticated } = useAuth();
    const { isDarkTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const destination = location.state?.from?.pathname || "/admin";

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
            <div className="admin-login-topbar">
                <Link to="/" className="admin-btn admin-btn-ghost">
                    ← Voltar ao Portfólio
                </Link>
                <ThemeToggleButton id="login-darkmode-toggle" />
            </div>

            <div className="admin-login-card">
                <div className="admin-window-bar" aria-hidden="true">
                    <span className="admin-dot"></span>
                    <span className="admin-dot"></span>
                    <span className="admin-dot"></span>
                </div>

                <div className="admin-login-body">
                    <div className="admin-login-brand">
                        <img
                            src={isDarkTheme ? logoDark : logoLight}
                            alt="Logo LB"
                            className="admin-login-logo"
                        />
                        <h1>Painel Admin</h1>
                        <p>Gerencie os projetos e tecnologias do seu portfólio.</p>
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
