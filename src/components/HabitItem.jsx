export function HabitItem({ habit, onToggle, onRemove }) {
  function handleToggle() {
    onToggle(habit.id);
  }

  function handleRemove() {
    onRemove(habit.id);
  }

  return (
    <li className={`habit-item ${habit.done ? 'habit-item--done' : ''}`}>
      <button className="habit-item__checkbox" onClick={handleToggle}>
        {habit.done ? '✔' : ''}
      </button>

      <div className="habit-item__content">
        <span className="habit-item__name">{habit.name}</span>

        {habit.done && <span className="habit-item__badge">Concluído</span>}
      </div>

      <button className="habit-item__remove" onClick={handleRemove}>
        x
      </button>
    </li>
  );
}
