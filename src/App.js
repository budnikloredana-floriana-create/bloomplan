import { useState, useEffect } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

const API = 'https://bloomplan-api.onrender.com/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(API)
      .then(response => setTasks(response.data))
      .catch(() => setError('Не вдалося завантажити завдання'))
      .finally(() => setLoading(false));
  }, []);

  async function addTask(task) {
    try {
      const response = await axios.post(API, task);
      setTasks(prev => [...prev, response.data]);
      setError('');
      return true;
    } catch {
      setError('Помилка додавання');
      return false;
    }
  }

  async function deleteTask(id) {
    if (!window.confirm('Видалити завдання?')) return;

    try {
      await axios.delete(`${API}/${id}`);
      setTasks(prev => prev.filter(task => task.id !== id));
      setError('');
    } catch {
      setError('Помилка видалення');
    }
  }

  async function editTask(id, updatedTask) {
    try {
      const response = await axios.put(`${API}/${id}`, updatedTask);

      setTasks(prev => prev.map(task =>
        task.id === id ? response.data : task
      ));

      setError('');
      return true;
    } catch {
      setError('Помилка редагування');
      return false;
    }
  }

  function toggleTask(task) {
    return editTask(task.id, {
      ...task,
      completed: !task.completed
    });
  }

  const completed = tasks.filter(task => task.completed).length;

  const progress = tasks.length
    ? Math.round(completed / tasks.length * 100)
    : 0;

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase()) &&
    (
      filter === 'all' ||
      (filter === 'completed' && task.completed) ||
      (filter === 'active' && !task.completed)
    )
  );

  return (
    <>
      <header>
        <div className="logo">✿ BloomPlan</div>
        <span>Твій персональний планувальник</span>
      </header>

      <main>
        <section className="hero">
          <span>YOUR PRODUCTIVE SPACE</span>
          <h1>Маленькі кроки — великі мрії</h1>
          <p>Плануй свій день та досягай цілей разом із BloomPlan.</p>
        </section>

        <section className="stats">
          <div>
            <span>Усі завдання</span>
            <h2>{tasks.length}</h2>
          </div>

          <div>
            <span>Виконано</span>
            <h2>{completed}</h2>
          </div>

          <div>
            <span>У процесі</span>
            <h2>{tasks.length - completed}</h2>
          </div>

          <div>
            <span>Прогрес</span>
            <h2>{progress}%</h2>
          </div>
        </section>

        <div className="progress">
          <div style={{ width: `${progress}%` }} />
        </div>

        <TaskForm onAddTask={addTask} />

        <section className="tasks">
          <h2>Мої завдання</h2>

          <div className="filters">
            <input
              placeholder="Пошук завдань..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option value="all">Усі завдання</option>
              <option value="active">У процесі</option>
              <option value="completed">Виконані</option>
            </select>
          </div>

          {loading && <p>Завантаження...</p>}
          {error && <p className="error">{error}</p>}

          {!loading && (
            <TaskList
              tasks={filteredTasks}
              onDelete={deleteTask}
              onEdit={editTask}
              onToggle={toggleTask}
            />
          )}
        </section>
      </main>

      <footer>BloomPlan © 2026 | Плануй. Дій. Розквітай.</footer>
    </>
  );
}

export default App;