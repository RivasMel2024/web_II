export const AGREGAR_ACTION = 'AGREGAR_TAREA'

export const estadoInicial = {
    tareas: [],
    filtroActual: 'todas',
}

export const tareasReducer = (state, action) => {
    switch(action.type){
        case AGREGAR_ACTION:
            return {
                ...state, 
                tareas: [...state.tareas, action.payload]
            }
    }
}