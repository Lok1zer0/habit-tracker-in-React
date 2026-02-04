import { useState } from 'react';

export function HabitForm({ onAddHabit }) {
  const [name, setName] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const trimmed = name.trim();

    if (!trimmed) {
      return;
    }

    onAddHabit(trimmed);
    setName('');
  }

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Novo hábito (ex: beber água)"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}
