import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Навчання');
  const [date, setDate] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !date) return;

    const success = await onAddTask({
      title: title.trim(),
      category,
      date,
      completed: false
    });

    if (success) {
      setTitle('');
      setDate('');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h2>Нове завдання</h2>

      <input
        placeholder="Назва завдання"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />

      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
      >
        <option>Навчання</option>
        <option>Особисте</option>
        <option>Робота</option>
        <option>Покупки</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
        required
      />

      <button type="submit">+ Додати завдання</button>
    </form>
  );
}

export default TaskForm;