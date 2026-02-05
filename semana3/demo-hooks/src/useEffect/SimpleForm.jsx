import { useEffect, useState } from "react"
import { Message } from "./Message"

export const SimpleForm = () => {

    const [formData, setFormData] = useState({
        username: "melisa.rivas",
        email: "melisa.rivas@example.com"
    })

    const {username, email} = formData

    function onChangeValue({target}){
        const {name, value} = target
        setFormData({
            ...formData,
            [name]: value // propiedad computada
        })
        
    }

    useEffect(() => {
        // console.log("El comando ha sido ejecutado");
    })

    useEffect(() => {
        console.log("El componente se ha montado");
    }, [])

    useEffect(() => {
        console.log("Se ha modificado el email");
    }, [email])

    return (
        <>
            <h1>SimpleForm</h1>
            <input name="username" type="text" placeholder="Username" value={username} onChange={onChangeValue}/>
            <input name="email" type="text" placeholder="Email" value={email} onChange={onChangeValue}/>

            {(username != "admin") && <Message />}
        </>
  )
}
