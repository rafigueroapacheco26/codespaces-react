import { useState } from "react"

export default function MostrarOcultar() {

    const [visible, setVisible] = useState(false)

    return (
        <>
            <button onClick={() => setVisible(!visible)}>{visible ? "Ocultar" : "Mostrar"}</button>
            {(visible && <h1>React es una biblioteca para crear interfaces.
            </h1>)}
        </>
    )
}