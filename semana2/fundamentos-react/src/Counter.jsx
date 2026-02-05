import React, { useState } from 'react'

// En un archivo solo puedo exportar un elemento por defecto

export const Counter = ({initialValue}) => {
    const [ counter, setCounter ] = useState(initialValue) // valor inicial del counter

    const decrement = () => {
        setCounter(counter - 1)
    }
    
    return (
        <>
            <h1>{counter}</h1>
            <button onClick={() => {
                setCounter(counter+1)
            }}>+</button>
            <button onClick={decrement}>-</button>
        </>
    )
}
