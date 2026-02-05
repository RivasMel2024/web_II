

const FilterBar = () => {
  

  const filtros = [
    { value: 'todas', label: 'Todas', color: 'gray' },
    { value: 'trabajo', label: 'Trabajo', color: 'blue' },
    { value: 'personal', label: 'Personal', color: 'green' },
    { value: 'estudio', label: 'Estudio', color: 'purple' }
  ];

  const handleFiltro = (categoria) => {
    
  };

  const getColorClasses = (color, isActive) => {
    const colorMap = {
      gray: isActive ? 'bg-gray-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
      blue: isActive ? 'bg-blue-600 text-white' : 'bg-blue-200 text-blue-700 hover:bg-blue-300',
      green: isActive ? 'bg-green-600 text-white' : 'bg-green-200 text-green-700 hover:bg-green-300',
      purple: isActive ? 'bg-purple-600 text-white' : 'bg-purple-200 text-purple-700 hover:bg-purple-300'
    };
    return colorMap[color];
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Filtrar por categoría</h3>
      <div className="flex flex-wrap gap-2">
        {filtros.map(filtro => (
          <button
            key={filtro.value}
            onClick={() => handleFiltro(filtro.value)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${getColorClasses(
              filtro.color,
              false // ACTUALIZAR EN CLASE
            )}`}
          >
            {filtro.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;