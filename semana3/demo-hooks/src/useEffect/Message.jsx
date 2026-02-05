import { useEffect } from "react";

// Los custom hooks retornan objetos, por ello hay que destructurarlos

export const Message = () => {
    const mouseMoveListener = (event) => {
        console.log(event);
    }

    useEffect(() => {
        window.addEventListener('mousemove', mouseMoveListener)

        return () => {
            window.removeEventListener('mousemove', mouseMoveListener)
        }
    }, [])

    return (
        <h3>Este usuario no existe</h3>
    )
}
