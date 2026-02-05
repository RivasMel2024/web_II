import React from 'react'

export const HolaMundo = () => {
    let nombre = 'Melisa'
    return (
        // Solo permite una sola etiqueta padre
        // Existen los Fragment <> </> para evitar esto
        <>
        <h1>Hola, este es mi primer componente</h1>
        <h2>Mi nombre es {nombre}</h2>
        </>
    )
}
