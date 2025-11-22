import React, {useState}from 'react'
import Login from './Login'
import Logout from './Logout'

const Sesion = () => {
    
const [isLoggedIn, setIsLoggedIn] = useState (false)

  return (
    <div>
      {isLoggedIn ? <Logout/> : <Login/>}
      <button
      onClick={()=>setIsLoggedIn(!isLoggedIn)}
      >{isLoggedIn ? 'Cerrer sesion' : 'iniciar sesion'}</button>
    </div>
  )
}

export default Sesion
//creacion de un componente para iniciar