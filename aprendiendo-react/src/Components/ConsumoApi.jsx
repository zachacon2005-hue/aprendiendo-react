import React, {useEffect,useState}from 'react'

const ConsumoApi = () => {
    
    const [data, setData] = useState("")
   
    const getData = async ()=>{
        try{
            const respuesta = await fetch('https://api.sampleapis.com/beers/ale')
            const json = await respuesta.json()
            setData(json)

        } catch(error){
            setData(error.menssage)
        }
    }

   useEffect(()=>{
       getData()

   },[])


  return (
    <pre>
      {JSON.stringify(data,null,2)}
    </pre>
  )
}

export default ConsumoApi
//creacion de un componente para consumir una API externa