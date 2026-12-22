import React from "react";
import "./Welcome.css";
import { avatarSaudacao } from "../../../assets/images.js";

const Welcome = ({ onEnter }) => {
    return (
        <div className="parent-container">
            <div className="welcome-container">
                <div className="welcome-text">
                    <h1>Bem-vindo ao meu</h1>
                    <h2>Portfólio &hearts;</h2>
                    <p>Vamos lá?</p>
                    <button
                        type="button"
                        className="welcome-button"
                        onClick={onEnter}
                    >
                        ENTRAR
                    </button>
                </div>
                <div className="welcome-avatar-wrapper">
                    <img
                        src={avatarSaudacao}
                        alt="Avatar de Laysa acenando"
                        className="avatar"
                    />
                </div>
            </div>
        </div>
    );
};

export default Welcome;
