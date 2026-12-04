import { useState } from 'react';

function TaskList({ tasks, onDelete, onEdit, onToggle }) {
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  function startEdit(task) {
    setEditingId(task.id);
    setTitle(task.title);
    setCategory(task.category);
    setDate(task.date);
  }

  async function saveEdit(task) {
    if (!title.trim() || !date) return;

    const success = await onEdit(task.id, {
      ...task,
      title: title.trim(),
      category,
      date
    });

    if (success) setEditingId(null);
  }

  return (
    <div className="task-list">
      {tasks.length === 0 && <p>Завдань не знайдено</p>}

      {tasks.map(task => (
        <div className="task-card" key={task.id}>
          {editingId === task.id ? (
            <>
              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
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
              />

              <button onClick={() => saveEdit(task)}>
                Зберегти
              </button>

              <button onClick={() => setEditingId(null)}>
                Скасувати
              </button>
            </>
          ) : (
            <>
              <span className="category">{task.category}</span>

              <h3 className={task.completed ? 'completed' : ''}>
                {task.title}
              </h3>

              <p>Термін: {task.date}</p>

              <p>
                {task.completed ? 'Виконано' : 'У процесі'}
              </p>

              <div className="actions">
                <button onClick={() => onToggle(task)}>
                  {task.completed ? 'Відновити' : 'Виконано'}
                </button>

                <button onClick={() => startEdit(task)}>
                  Редагувати
                </button>

                <button
                  className="delete"
                  onClick={() => onDelete(task.id)}
                >
                  Видалити
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default TaskList;