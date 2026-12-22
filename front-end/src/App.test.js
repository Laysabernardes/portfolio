import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./services/api", () => ({
    __esModule: true,
    TOKEN_STORAGE_KEY: "portfolio_admin_token",
    USER_STORAGE_KEY: "portfolio_admin_user",
    default: {
        get: jest.fn(() => Promise.resolve({ data: [] })),
        post: jest.fn(() => Promise.resolve({ data: {} })),
        patch: jest.fn(() => Promise.resolve({ data: {} })),
        delete: jest.fn(() => Promise.resolve({ data: {} })),
    },
}));

const originalPublicUrl = process.env.PUBLIC_URL;

beforeEach(() => {
    localStorage.clear();
    process.env.PUBLIC_URL = "/portfolio";
});

afterEach(() => {
    process.env.PUBLIC_URL = originalPublicUrl;
    window.history.pushState({}, "", "/");
});

test("renderiza o loader inicial do portfólio na raiz", () => {
    window.history.pushState({}, "", "/");
    render(<App />);
    expect(document.querySelector(".loader-container")).toBeInTheDocument();
});

test("renderiza a tela de login em /admin/login mesmo com PUBLIC_URL=/portfolio", () => {
    window.history.pushState({}, "", "/admin/login");
    render(<App />);
    expect(screen.getByRole("heading", { name: /painel admin/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/e-mail/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^senha$/i)).toBeInTheDocument();
});

test("redireciona /admin para a tela de login quando não autenticado", () => {
    window.history.pushState({}, "", "/admin");
    render(<App />);
    expect(screen.getByRole("heading", { name: /painel admin/i })).toBeInTheDocument();
});

test("renderiza a tela de login em /portfolio/admin/login", () => {
    window.history.pushState({}, "", "/portfolio/admin/login");
    render(<App />);
    expect(screen.getByRole("heading", { name: /painel admin/i })).toBeInTheDocument();
});
