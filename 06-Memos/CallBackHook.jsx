import React, { useCallback, useState } from 'react'
import useCounter from '../hooks/useCounter'
import ShowIncrement from './ShowIncrement'

const CallBackHook = () => {
  
//const {counter} = useCounter(); 
  
const [counter, setCounter] = useState(10)

    const increment=useCallback(()=>{
        setCounter((value)=>value+1);
    },[]);



return (
    <>
    
    <h1>CallBackHook: {counter}</h1>

    <hr/>

    <ShowIncrement
    increment={increment}
    />


    </>
  )
}

export default CallBackHook