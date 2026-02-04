import { HabitItem } from './HabitItem';

export function HabitList({ habits, onToggleHabit, onRemoveHabit }) {
  if (!habits.length) {
    return (
      <p className="habit-empty">Nenhum hábito ainda. Comece adicionando um.</p>
    );
  }

  const total = habits.length;
  const doneCount = habits.filter((habit) => habit.done).length;
  const percentage = Math.round((doneCount / total) * 100);

  return (
    <section className="habit-list">
      <header className="habit-list__summary">
        <div className="habit-list__numbers">
          <span>Total: {total}</span>
          <span>Concluídos hoje: {doneCount}</span>
        </div>

        <div className="habit-list__progress">
          <div className="habit-list__progress-bar">
            <div
              className="habit-list__progress-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <span className="habit-list__progress-label">
            {percentage}% do dia concluído
          </span>
        </div>
      </header>

      <ul>
        {habits.map((habit) => (
          <HabitItem
            key={habit.id}
            habit={habit}
            onToggle={onToggleHabit}
            onRemove={onRemoveHabit}
          />
        ))}
      </ul>
    </section>
  );
}
