import React from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="hero section">
      <div className="container">
        <span className="badge">Atendimento Nutricional</span>
        <h2>Plano alimentar semanal com acompanhamento humanizado</h2>
        <p>
          Organize sua alimentação, entenda seus hábitos e envie sua rotina completa para avaliação
          profissional.
        </p>
        <Link className="button" to="/solicitar-consulta">
          Começar agora
        </Link>

        <div className="highlights">
          <article className="highlight-card">
            <h3>Rotina semanal</h3>
            <p>Registre o que você come em cada dia da semana e tenha visão completa dos seus hábitos.</p>
          </article>
          <article className="highlight-card">
            <h3>Avaliação individual</h3>
            <p>Compartilhe seus dados para uma consulta direcionada aos seus objetivos.</p>
          </article>
          <article className="highlight-card">
            <h3>Contato rápido</h3>
            <p>Envio direto da solicitação por WhatsApp e e-mail para agilizar o agendamento.</p>
          </article>
        </div>
      </div>
    </section>
  );
}