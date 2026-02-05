import TaskItem from "./TaskItem";


const TaskList = () => {


  // Filtrar tareas según el filtro actual
  const tareasFiltradas = 'todas';
    

  // Estadísticas
  const totalTareas = 0;
  const tareasCompletadas = 0
  const tareasPendientes = totalTareas - tareasCompletadas;

  if (totalTareas === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <h3 className="text-lg font-medium text-gray-900 mb-1">No hay tareas</h3>
        <p className="text-gray-500">Agrega tu primera tarea usando el formulario de arriba</p>
      </div>
    );
  }

  return (
    <div>
      {/* Estadísticas */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-blue-600">{totalTareas}</p>
            <p className="text-sm text-gray-600">Total</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-600">{tareasCompletadas}</p>
            <p className="text-sm text-gray-600">Completadas</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-orange-600">{tareasPendientes}</p>
            <p className="text-sm text-gray-600">Pendientes</p>
          </div>
        </div>
      </div>

      {/* Lista de tareas */}
      <div className="space-y-3">
        {tareasFiltradas.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
            No hay tareas en esta categoría
          </div>
        ) : (
          //Iterar tareas
          <TaskItem/>
        )}
      </div>
    </div>
  );
};

export default TaskList;