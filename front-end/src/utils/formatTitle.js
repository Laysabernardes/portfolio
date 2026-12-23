import React from "react";

// Mantém o charme editorial colocando a última palavra em itálico roxo
export const renderEditorialTitle = (title = "") => {
    const trimmed = title.trim();
    if (!trimmed) return null;
    const words = trimmed.split(/\s+/);
    if (words.length < 2) return trimmed;
    const last = words.pop();
    return (
        <>
            {words.join(" ")} <em>{last}</em>
        </>
    );
};
