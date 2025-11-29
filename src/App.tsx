import { useState, useEffect } from 'react';
import { ListTodo, Filter } from 'lucide-react';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import { Todo } from './types/todo';
import {
  loadTodos,
  addTodo,
  updateTodo,
  deleteTodo,
  toggleTodoComplete,
} from './utils/localStorage';

type FilterType = 'all' | 'active' | 'completed';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    setTodos(loadTodos());
  }, []);

  const handleAddTodo = (title: string, description: string) => {
    const newTodo = addTodo(title, description);
    setTodos([...todos, newTodo]);
  };

  const handleUpdateTodo = (title: string, description: string) => {
    if (editingTodo) {
      const updated = updateTodo(editingTodo.id, { title, description });
      if (updated) {
        setTodos(todos.map((todo) => (todo.id === updated.id ? updated : todo)));
        setEditingTodo(null);
      }
    }
  };

  const handleToggleTodo = (id: string) => {
    const updated = toggleTodoComplete(id);
    if (updated) {
      setTodos(todos.map((todo) => (todo.id === updated.id ? updated : todo)));
    }
  };

  const handleDeleteTodo = (id: string) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      deleteTodo(id);
      setTodos(todos.filter((todo) => todo.id !== id));
    }
  };

  const handleEditClick = (todo: Todo) => {
    setEditingTodo(todo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <ListTodo size={40} className="text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">TO DO LIST</h1>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter size={20} className="text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Filter:</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Semua ({stats.total})
            </button>
            <button
              onClick={() => setFilter('active')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'active'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Aktif ({stats.active})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'completed'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Selesai ({stats.completed})
            </button>
          </div>
        </div>

        <TodoForm
          onSubmit={editingTodo ? handleUpdateTodo : handleAddTodo}
          onCancel={editingTodo ? () => setEditingTodo(null) : undefined}
          editTodo={editingTodo}
        />

        <div className="space-y-3">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <p className="text-gray-400 text-lg">Tidak ada daftar</p>
              <p className="text-gray-400 text-sm mt-1">
                {filter !== 'all'
                  ? `No ${filter} todos`
                  : 'Mulai tambah to do kamu'}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggleTodo}
                onEdit={handleEditClick}
                onDelete={handleDeleteTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
