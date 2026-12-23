import { render, screen, waitFor } from "@testing-library/react";
import api from "./services/api";
import App from "./App";

jest.mock("./services/api", () => ({
    __esModule: true,
    TOKEN_STORAGE_KEY: "portfolio_admin_token",
    USER_STORAGE_KEY: "portfolio_admin_user",
    default: {
        get: jest.fn(),
        post: jest.fn(),
        patch: jest.fn(),
        delete: jest.fn(),
    },
}));

const originalPublicUrl = process.env.PUBLIC_URL;

beforeEach(() => {
    localStorage.clear();
    process.env.PUBLIC_URL = "/portfolio";
    api.get.mockResolvedValue({ data: [] });
});

afterEach(() => {
    process.env.PUBLIC_URL = originalPublicUrl;
    window.history.pushState({}, "", "/");
});

test("renderiza o hero profissional de Dados & Analytics na raiz", async () => {
    window.history.pushState({}, "", "/");
    render(<App />);
    expect(screen.getByRole("heading", { name: /laysa bernardes/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /experiência profissional/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /stack de dados/i })).toBeInTheDocument();
    await waitFor(() =>
        expect(screen.getByText(/nenhum projeto publicado ainda/i)).toBeInTheDocument()
    );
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

test("renderiza a página 404 para rotas inexistentes", () => {
    window.history.pushState({}, "", "/rota-que-nao-existe");
    render(<App />);
    expect(screen.getByRole("heading", { name: /ops! página não encontrada/i })).toBeInTheDocument();
});
