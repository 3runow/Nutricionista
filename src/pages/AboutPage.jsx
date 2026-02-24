import React from 'react';

const testimonials = [
  {
    text: '“Perdi 7kg com saúde e sem dietas radicais. O plano ficou perfeito para minha rotina de trabalho.”',
    author: 'Mariana, 34 anos',
  },
  {
    text: '“Finalmente consegui organizar minhas refeições da semana e controlar a ansiedade alimentar.”',
    author: 'Carla, 29 anos',
  },
  {
    text: '“Atendimento muito humano e prático. Em poucas semanas já senti mais energia no dia a dia.”',
    author: 'Renata, 41 anos',
  },
];

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container about-layout">
        <div className="about-card">
          <h2>Sobre Mim</h2>
          <p>
            Sou nutricionista com foco em reeducação alimentar e planejamento personalizado, ajudando
            pacientes a construírem uma rotina saudável com constância e equilíbrio.
          </p>
          <p>
            O acompanhamento considera sua rotina real, preferências alimentares e objetivos, com um
            plano prático para o dia a dia.
          </p>
        </div>
        <div className="about-card">
          <h3>Como funciona o atendimento</h3>
          <ul>
            <li>Levantamento da rotina alimentar semanal.</li>
            <li>Análise de hábitos e tipos de alimentos consumidos.</li>
            <li>Consulta individual com orientação personalizada.</li>
            <li>Ajustes progressivos para resultados sustentáveis.</li>
          </ul>
        </div>
      </div>

      <div className="container testimonials-section">
        <h3>Depoimentos de clientes</h3>
        <div className="testimonials-track" aria-label="Depoimentos de clientes">
          {testimonials.map((testimonial) => (
            <article key={testimonial.author} className="testimonial-card">
              <p>{testimonial.text}</p>
              <span>— {testimonial.author}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}