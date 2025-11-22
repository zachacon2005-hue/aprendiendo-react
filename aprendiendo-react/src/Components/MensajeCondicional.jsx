import React,{useState}from 'react'

const MensajeCondicional = () => {

    const [mensaje, setMensaje] = useState('')

  return (
    <div>
      <input
      type='text'
      placeholder='Escribe un mensaje'
      value={mensaje}
      onChange={(e)=>setMensaje(e.target.value)}
      />
      {mensaje ? <p>Tu mensaje es:{mensaje}</p>: <p>No hay ningun mensaje aun</p>}
      {mensaje && <button onClick={()=>{alert(`Mensaje enviado. Mensaje:${mensaje}`)}}>Enviar</button>}
    </div>
  )
}

export default MensajeCondicional
//creacion de un mensaje condicional que muestra un mensaje si el usuario escribe algo en el input