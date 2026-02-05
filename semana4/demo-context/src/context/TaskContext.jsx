import { createContext, useReducer } from 'react'
import { estadoInicial, tareasReducer } from '../reducers/taksReducer'

export const TasksStateContext = createContext()
export const TaskDispatchContext = createContext()

export const TaskContext = ({children}) => {

    const [state, dispatch] = useReducer(tareasReducer, estadoInicial)

    return (
        <TasksStateContext value={state}>
            <TaskDispatchContext value={dispatch}>
                {children}
            </TaskDispatchContext>
        </TasksStateContext>
    )
}
