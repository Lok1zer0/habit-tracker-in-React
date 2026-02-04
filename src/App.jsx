import './App.css';
import { Header } from './components/Header';
import { HabitForm } from './components/HabitForm';
import { HabitList } from './components/HabitList';
import { HabitFilter } from './components/HabitFilter';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useState, useMemo } from 'react';

export default function App() {
  const [habits, setHabits] = useLocalStorage('habit-tracker:habits', []);
  const [filter, setFilter] = useState('all');

  function handleAddHabit(name) {
    const newHabit = {
      id: crypto.randomUUID(),
      name,
      done: false,
    };

    setHabits((previousHabits) => [newHabit, ...previousHabits]);
  }

  function handleToggleHabit(id) {
    setHabits((previousHabits) =>
      previousHabits.map((habit) => {
        if (habit.id !== id) {
          return habit;
        }

        return {
          ...habit,
          done: !habit.done,
        };
      }),
    );
  }

  function handleRemoveHabit(id) {
    setHabits((previousHabits) =>
      previousHabits.filter((habit) => habit.id !== id),
    );
  }

  function handleChangeFilter(newFilter) {
    setFilter(newFilter);
  }

  const filteredHabits = useMemo(() => {
    if (filter === 'pending') {
      return habits.filter((habit) => !habit.done);
    }

    if (filter === 'done') {
      return habits.filter((habit) => habit.done);
    }

    return habits;
  }, [habits, filter]);

  return (
    <div className="app">
      <Header />
      <main>
        <HabitForm onAddHabit={handleAddHabit} />

        <HabitFilter
          currentFilter={filter}
          onChangeFilter={handleChangeFilter}
        />

        <HabitList
          habits={filteredHabits}
          onToggleHabit={handleToggleHabit}
          onRemoveHabit={handleRemoveHabit}
        />
      </main>
    </div>
  );
}
