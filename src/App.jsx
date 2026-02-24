import React from 'react';
import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ConsultationPage from './pages/ConsultationPage';

export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="container header-content">
          <NavLink className="brand" to="/" aria-label="Voltar para o início">
            <svg
              className="brand-icon"
              viewBox="0 0 64 64"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient id="brandAppleBody" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8ae066" />
                  <stop offset="100%" stopColor="#3d8f60" />
                </linearGradient>
              </defs>
              <path d="M35 10c0-3 2-6 5-7 2 4 1 8-2 11-2 2-4 3-6 3 1-2 3-4 3-7z" fill="#5f3b1f" />
              <path d="M30 13c-5-4-12-3-16 3 6 2 11 0 14-3h2z" fill="#2f8a4b" />
              <path
                d="M32 16c11 0 20 8 20 20 0 13-9 24-20 24S12 49 12 36c0-12 9-20 20-20z"
                fill="url(#brandAppleBody)"
              />
              <ellipse cx="26" cy="28" rx="5" ry="3" fill="#b8f59c" opacity="0.55" />
            </svg>
            <span className="brand-text">NutriCare</span>
          </NavLink>
          <nav className="nav-menu" aria-label="Menu principal">
            <NavLink
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
              to="/sobre"
            >
              Sobre Mim
            </NavLink>
            <NavLink
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
              to="/solicitar-consulta"
            >
              Solicitar Consulta
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="page-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/solicitar-consulta" element={<ConsultationPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">
          <p>NutriCare | Atendimento personalizado para sua rotina.</p>
        </div>
      </footer>
    </>
  );
}