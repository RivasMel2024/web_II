
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import { TaskContext } from './context/TaskContext';

function App() {
  return (
    <TaskContext>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
               Gestor de Tareas
            </h1>
            <p className="text-gray-600">
              Ejemplo de Context API + useReducer
            </p>
          </header>
          
          <TaskForm />
          <FilterBar />
          <TaskList />
        </div>
      </div>
    </TaskContext>
  );
}

export default App;