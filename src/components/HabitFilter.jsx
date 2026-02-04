const FILTERS = {
  all: 'all',
  pending: 'pending',
  done: 'done',
};

export function HabitFilter({ currentFilter, onChangeFilter }) {
  function handleChange(event) {
    onChangeFilter(event.target.value);
  }

  return (
    <div className="habit-filter">
      <span>Mostrar:</span>

      <select value={currentFilter} onChange={handleChange}>
        <option value={FILTERS.all}>Todos</option>
        <option value={FILTERS.pending}>Pendentes</option>
        <option value={FILTERS.done}>Concluídos</option>
      </select>
    </div>
  );
}
