import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { useTranslation } from "react-i18next";
import "./NavBar.css";
import logo from "../assets/VeRent logo.png";

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "fr", label: "French" }
];

export default function NavBar() {
  const { t, i18n } = useTranslation();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [langOpen, setLangOpen] = useState(false);

  const currentLang = languages.find(l => l.code === i18n.language) || languages[0];

  const handleLangChange = (code) => {
    i18n.changeLanguage(code);
    setLangOpen(false);
  };

  return (
    <nav className="vr-navbar">
      <div className="vr-navbar-left">
        <img src={logo} alt="VeRent Logo" className="vr-navbar-logo" draggable="false" />
      </div>
      <ul className="vr-navbar-links">
        <li>
          <NavLink to="/home" className={({isActive}) => isActive ? "active" : undefined}>
            {t("home")}
          </NavLink>
        </li>
        <li>
          <NavLink to="/vehicles" className={({isActive}) => isActive ? "active" : undefined}>
            {t("vehicles")}
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({isActive}) => isActive ? "active" : undefined}>
            {t("contact")}
          </NavLink>
        </li>
        <li className="vr-navbar-lang">
          <button className="vr-navbar-lang-btn" onClick={() => setLangOpen(v => !v)}>
            {t("language")}: {currentLang.label} <span style={{fontSize:12}}>▼</span>
          </button>
          {langOpen && (
            <div className="vr-navbar-lang-dropdown" onMouseLeave={()=>setLangOpen(false)}>
              {languages.map(l => (
                <div
                  key={l.code}
                  className={`vr-navbar-lang-item${i18n.language===l.code ? " selected" : ""}`}
                  onClick={() => handleLangChange(l.code)}
                >
                  {l.label} {i18n.language===l.code && "✓"}
                </div>
              ))}
            </div>
          )}
        </li>
        <li>
          {user && user.token ? (
            <NavLink to="/profile" className={({isActive}) => "vr-navbar-profile" + (isActive ? " active" : "")} title={t("profile")}>
              <i className="bi bi-person-circle" style={{fontSize: "1.5em"}}></i>
            </NavLink>
          ) : (
            <button className="vr-navbar-login-btn" onClick={() => navigate("/login")}>
              <i className="bi bi-box-arrow-in-right" style={{fontSize: "1.3em"}}></i> {t("login")}
            </button>
          )}
        </li>
      </ul>
    </nav>
  );
}