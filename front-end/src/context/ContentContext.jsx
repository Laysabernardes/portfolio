import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getPortfolioContent } from "../services/contentService";
import { readCache, writeCache, CACHE_KEYS } from "../utils/cache";
import {
    PROFILE,
    HERO_METRICS,
    PILLARS,
    EXPERIENCES,
    EDUCATION,
    CERTIFICATIONS,
    COMMUNITY,
} from "../constants/portfolio";

export const DEFAULT_SECTION_HEADERS = {
    about: {
        eyebrow: "Sobre Mim",
        title: "Dados, SQL Server, ETL & Analytics",
        subtitle: "",
    },
    experience: {
        eyebrow: "Trajetória",
        title: "Experiência Profissional",
        subtitle:
            "Evolução consistente na área de dados e integração — do estágio à liderança de integrações de grandes parceiros logísticos.",
    },
    skills: {
        eyebrow: "Competências Técnicas",
        title: "Stack de Dados & Engenharia",
        subtitle:
            "Ferramentas e tecnologias que utilizo no dia a dia para ingestão, qualidade, modelagem, análise preditiva e integração de dados — todas gerenciadas dinamicamente pelo painel Admin.",
    },
    projects: {
        eyebrow: "Portfólio",
        title: "Projetos em Destaque",
        subtitle:
            "Análises de dados, modelos preditivos e aplicações web — todos gerenciados e atualizados diretamente pelo painel Admin.",
    },
    education: {
        eyebrow: "Credenciais",
        title: "Formação, Certificações & Comunidade",
        subtitle:
            "Aprendizado contínuo focado em Engenharia de Dados, arquitetura cloud e participação ativa na comunidade de tecnologia.",
    },
    contact: {
        eyebrow: "Contato",
        title: "Vamos conversar sobre dados?",
        subtitle:
            "Aberta a oportunidades em Análise de Dados, Engenharia de Dados e projetos de integração & ETL.",
    },
};

export const DEFAULT_CONTENT = {
    sectionHeaders: DEFAULT_SECTION_HEADERS,
    profile: {
        ...PROFILE,
        headerSubtitle: "Dados & Analytics",
        resumeURL: "",
        photoLightURL: "",
        photoDarkURL: "",
        heroTags: ["SQL Server", "Python", "ETL", "AWS S3", "Modelagem"],
        marqueeSpeed: 38,
    },
    heroMetrics: HERO_METRICS,
    pillars: PILLARS,
    experiences: EXPERIENCES,
    education: EDUCATION,
    certifications: CERTIFICATIONS,
    community: COMMUNITY,
};

const mergeSectionHeaders = (remoteHeaders = {}) => {
    const merged = {};
    for (const key of Object.keys(DEFAULT_SECTION_HEADERS)) {
        const def = DEFAULT_SECTION_HEADERS[key];
        const rem = remoteHeaders?.[key] || {};
        merged[key] = {
            eyebrow: rem.eyebrow?.trim() ? rem.eyebrow : def.eyebrow,
            title: rem.title?.trim() ? rem.title : def.title,
            subtitle: rem.subtitle?.trim() ? rem.subtitle : def.subtitle,
        };
    }
    return merged;
};

const mergeContent = (remote) => {
    if (!remote || typeof remote !== "object") return DEFAULT_CONTENT;
    return {
        sectionHeaders: mergeSectionHeaders(remote.sectionHeaders),
        profile: {
            ...DEFAULT_CONTENT.profile,
            ...(remote.profile || {}),
            heroTags: Array.isArray(remote.profile?.heroTags)
                ? remote.profile.heroTags
                : DEFAULT_CONTENT.profile.heroTags,
        },
        heroMetrics: Array.isArray(remote.heroMetrics)
            ? remote.heroMetrics
            : DEFAULT_CONTENT.heroMetrics,
        pillars: Array.isArray(remote.pillars)
            ? remote.pillars
            : DEFAULT_CONTENT.pillars,
        experiences: Array.isArray(remote.experiences)
            ? remote.experiences
            : DEFAULT_CONTENT.experiences,
        education: Array.isArray(remote.education)
            ? remote.education
            : DEFAULT_CONTENT.education,
        certifications: Array.isArray(remote.certifications)
            ? remote.certifications
            : DEFAULT_CONTENT.certifications,
        community: Array.isArray(remote.community)
            ? remote.community
            : DEFAULT_CONTENT.community,
    };
};

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
    const [content, setContentState] = useState(() => {
        const cached = readCache(CACHE_KEYS.content);
        return cached ? mergeContent(cached) : DEFAULT_CONTENT;
    });
    const [isLoadingContent, setIsLoadingContent] = useState(true);

    const refreshContent = useCallback(async () => {
        try {
            const remote = await getPortfolioContent();
            const merged = mergeContent(remote);
            setContentState(merged);
            writeCache(CACHE_KEYS.content, merged);
            return merged;
        } catch {
            // Mantém cache/fallback local se a API estiver indisponível
            return null;
        } finally {
            setIsLoadingContent(false);
        }
    }, []);

    useEffect(() => {
        refreshContent();
    }, [refreshContent]);

    const applyContentUpdate = useCallback((remote) => {
        const merged = mergeContent(remote);
        setContentState(merged);
        writeCache(CACHE_KEYS.content, merged);
    }, []);

    return (
        <ContentContext.Provider
            value={{
                content,
                isLoadingContent,
                refreshContent,
                applyContentUpdate,
            }}
        >
            {children}
        </ContentContext.Provider>
    );
}

export function useContent() {
    const context = useContext(ContentContext);
    if (!context) {
        throw new Error("useContent deve ser usado dentro de um ContentProvider.");
    }
    return context;
}
