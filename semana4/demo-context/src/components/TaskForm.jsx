import { useContext, useState } from "react";
import { TasksStateContext, TaskDispatchContext } from "../context/TaskContext";
import { AGREGAR_ACTION } from "../reducers/taksReducer";


const TaskForm = () => {
  
  
  const [formData, setFormData] = useState({
    titulo: '',
    categoria: '',
    prioridad: 'media'
  });

  const [errores, setErrores] = useState({});

  const categorias = ['trabajo', 'personal', 'estudio'];
  const prioridades = ['baja', 'media', 'alta'];

  const state = useContext(TasksStateContext)
  const dispatch = useContext(TaskDispatchContext)


  // Validar formulario
  const validarForm = () => {
    const nuevosErrores = {};

    if (!formData.titulo.trim()) {
      nuevosErrores.titulo = 'El título es requerido';
    } else if (formData.titulo.length > 50) {
      nuevosErrores.titulo = 'Máximo 50 caracteres';
    }

    if (!formData.categoria) {
      nuevosErrores.categoria = 'Selecciona una categoría';
    }

    return nuevosErrores;
  };

  // Manejar cambios en inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Limpiar error del campo al escribir
    if (errores[name]) {
      setErrores({
        ...errores,
        [name]: null
      });
    }
  };

  // Manejar submit
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const nuevosErrores = validarForm();

    if (Object.keys(nuevosErrores).length === 0) {
      // Dispatch al reducer global usando la constante
      dispatch({
        type: AGREGAR_ACTION, 
        payload: {
          ...formData, 
          estado: "Incompleto"
        }
      })

      // Limpiar formulario
      setFormData({
        titulo: '',
        categoria: '',
        prioridad: 'media'
      });
      setErrores({});
    } else {
      setErrores(nuevosErrores);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Nueva Tarea</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Título */}
        <div>
          <label htmlFor="titulo" className="block text-sm font-medium text-gray-700 mb-1">
            Título
          </label>
          <input
            type="text"
            id="titulo"
            name="titulo"
            value={formData.titulo}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errores.titulo ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ej: Completar informe mensual"
          />
          {errores.titulo && (
            <p className="mt-1 text-sm text-red-600">{errores.titulo}</p>
          )}
        </div>

        {/* Categoría */}
        <div>
          <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 mb-1">
            Categoría
          </label>
          <select
            id="categoria"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errores.categoria ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Selecciona una categoría</option>
            {categorias.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
          {errores.categoria && (
            <p className="mt-1 text-sm text-red-600">{errores.categoria}</p>
          )}
        </div>

        {/* Prioridad */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Prioridad
          </label>
          <div className="flex gap-4">
            {prioridades.map(prioridad => (
              <label key={prioridad} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="prioridad"
                  value={prioridad}
                  checked={formData.prioridad === prioridad}
                  onChange={handleChange}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700 capitalize">{prioridad}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Botón Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Agregar Tarea
        </button>
      </form>
    </div>
  );
};

export default TaskForm;