
const TaskItem = ({ tarea }) => {
 
  const handleCompletar = () => {
    
  };

  const handleEliminar = () => {
    
  };

  const getCategoriaColor = (categoria) => {
    const colores = {
      trabajo: 'bg-blue-100 text-blue-800 border-blue-300',
      personal: 'bg-green-100 text-green-800 border-green-300',
      estudio: 'bg-purple-100 text-purple-800 border-purple-300'
    };
    return colores[categoria] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getPrioridadColor = (prioridad) => {
    const colores = {
      alta: 'text-red-600',
      media: 'text-yellow-600',
      baja: 'text-green-600'
    };
    return colores[prioridad];
  };

  return (
    <div className={`border-l-4 bg-white rounded-lg shadow-md p-4 ${
      tarea.completada ? 'border-gray-400 opacity-60' : 'border-blue-500'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <input
              type="checkbox"
              checked={tarea.completada}
              onChange={handleCompletar}
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
            />
            <h3 className={`text-lg font-semibold ${
              tarea.completada ? 'line-through text-gray-500' : 'text-gray-800'
            }`}>
              {tarea.titulo}
            </h3>
          </div>
          
          <div className="flex items-center gap-3 ml-8">
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoriaColor(tarea.categoria)}`}>
              {tarea.categoria.charAt(0).toUpperCase() + tarea.categoria.slice(1)}
            </span>
            <span className={`text-sm font-medium ${getPrioridadColor(tarea.prioridad)}`}>
              Prioridad: {tarea.prioridad}
            </span>
          </div>
        </div>

        <button
          onClick={handleEliminar}
          className="ml-4 text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded-lg transition-colors"
          aria-label="Eliminar tarea"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskItem;