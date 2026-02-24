import React, { useMemo, useState } from 'react';

const nutritionistPhone = '5513997380800';
const nutritionistEmail = 'brunowx0@gmail.com';

const meals = {
  'Café da manhã': ['Pão integral', 'Ovos', 'Frutas', 'Iogurte natural'],
  Almoço: ['Arroz', 'Feijão', 'Frango grelhado', 'Carne vermelha', 'Salada'],
  Lanche: ['Castanhas', 'Banana', 'Queijo branco', 'Vitamina'],
  Jantar: ['Sopa de legumes', 'Peixe', 'Carne vermelha', 'Legumes cozidos', 'Omelete'],
};

const weekDays = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

const foodTypesOptions = [
  'Carboidratos',
  'Proteínas',
  'Gorduras boas',
  'Legumes e verduras',
  'Frutas',
  'Laticínios',
  'Ultraprocessados',
];

const initialWeekSelections = weekDays.reduce((accumulator, day) => {
  accumulator[day] = [];
  return accumulator;
}, {});

export default function ConsultationPage() {
  const [activeDay, setActiveDay] = useState(weekDays[0]);
  const [weekSelections, setWeekSelections] = useState(initialWeekSelections);
  const [selectedFoodTypes, setSelectedFoodTypes] = useState([]);
  const [formData, setFormData] = useState({ nome: '', email: '', telefone: '', mensagem: '' });
  const [status, setStatus] = useState('');

  const activeDayFoods = useMemo(() => weekSelections[activeDay] || [], [activeDay, weekSelections]);

  function toggleFood(food) {
    setWeekSelections((current) => {
      const foodsForDay = current[activeDay] || [];
      const updatedFoodsForDay = foodsForDay.includes(food)
        ? foodsForDay.filter((item) => item !== food)
        : [...foodsForDay, food];

      return {
        ...current,
        [activeDay]: updatedFoodsForDay,
      };
    });
  }

  function toggleFoodType(type) {
    setSelectedFoodTypes((current) =>
      current.includes(type) ? current.filter((item) => item !== type) : [...current, type]
    );
  }

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const missingDays = weekDays.filter((day) => (weekSelections[day] || []).length === 0);
    if (missingDays.length > 0) {
      setStatus(`Preencha os alimentos de todos os dias da semana. Faltando: ${missingDays.join(', ')}.`);
      return;
    }

    if (selectedFoodTypes.length === 0) {
      setStatus('Selecione pelo menos um tipo de alimento que você consome.');
      return;
    }

    const weekText = weekDays
      .map((day) => `${day}: ${(weekSelections[day] || []).join(', ')}`)
      .join('\n');

    const message = [
      'Olá! Gostaria de agendar uma consulta nutricional.',
      `Nome: ${formData.nome}`,
      `E-mail: ${formData.email}`,
      `Telefone: ${formData.telefone}`,
      'Rotina alimentar semanal:',
      weekText,
      `Tipos de alimentos consumidos: ${selectedFoodTypes.join(', ')}`,
      `Observações: ${formData.mensagem || 'Sem observações'}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${nutritionistPhone}?text=${encodeURIComponent(message)}`;
    const mailtoUrl = `mailto:${nutritionistEmail}?subject=${encodeURIComponent('Solicitação de consulta nutricional')}&body=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    window.location.href = mailtoUrl;

    setStatus('Solicitação semanal preparada com sucesso. WhatsApp e e-mail foram abertos para envio.');
    setFormData({ nome: '', email: '', telefone: '', mensagem: '' });
    setWeekSelections(initialWeekSelections);
    setSelectedFoodTypes([]);
    setActiveDay(weekDays[0]);
  }

  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Solicitar Consulta</h2>
          <p>Preencha sua alimentação da semana e envie para avaliação nutricional.</p>
          <p className="contact-info">WhatsApp: 13 99999-9999 | E-mail: contato@nutricionista.com</p>
        </div>

        <div className="day-selector" role="tablist" aria-label="Dias da semana">
          {weekDays.map((day) => (
            <button
              key={day}
              type="button"
              className={`day-button ${activeDay === day ? 'day-button-active' : ''}`}
              onClick={() => setActiveDay(day)}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="food-grid">
          {Object.entries(meals).map(([mealName, options]) => (
            <fieldset key={mealName} className="food-card">
              <legend>
                {mealName} ({activeDay})
              </legend>
              {options.map((food) => (
                <label key={food}>
                  <input
                    type="checkbox"
                    checked={activeDayFoods.includes(food)}
                    onChange={() => toggleFood(food)}
                  />
                  {food}
                </label>
              ))}
            </fieldset>
          ))}
        </div>

        <aside className="summary" aria-live="polite">
          <h3>Resumo semanal</h3>
          <ul>
            {weekDays.map((day) => (
              <li key={day}>
                <strong>{day}:</strong>{' '}
                {(weekSelections[day] || []).length > 0
                  ? weekSelections[day].join(', ')
                  : 'Nenhum alimento selecionado'}
              </li>
            ))}
          </ul>
        </aside>

        <aside className="summary" aria-live="polite">
          <h3>Tipos de alimentos consumidos</h3>
          <div className="food-types-grid">
            {foodTypesOptions.map((type) => (
              <label key={type} className="type-option">
                <input
                  type="checkbox"
                  checked={selectedFoodTypes.includes(type)}
                  onChange={() => toggleFoodType(type)}
                />
                {type}
              </label>
            ))}
          </div>
        </aside>

        <section className="summary">
          <h3>Dados para contato</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="nome">Nome</label>
            <input id="nome" name="nome" value={formData.nome} onChange={handleInputChange} required />

            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="telefone">Telefone</label>
            <input
              id="telefone"
              name="telefone"
              value={formData.telefone}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="mensagem">Observações</label>
            <textarea
              id="mensagem"
              name="mensagem"
              rows="4"
              value={formData.mensagem}
              onChange={handleInputChange}
              placeholder="Objetivos, restrições, preferências..."
            />

            <button type="submit" className="button">
              Enviar via WhatsApp e E-mail
            </button>
          </form>
          {status && <p className="status">{status}</p>}
        </section>
      </div>
    </section>
  );
}