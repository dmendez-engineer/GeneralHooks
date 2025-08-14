import React, { useEffect, useMemo, useState } from 'react'
import useCounter from '../hooks/useCounter'
import Small from './small';

const heavyStuff=(iterationNumber=100)=>{

  for (let index = 0; index < iterationNumber; index++) {
    console.log('Ahi vamos (con useeffect)');
    
  }

  return `${iterationNumber} de veces iteradas`;
}

const MemoHook = () => {
  
  const{increment,decrement,counter}=useCounter(4000);

  
  const memorizedValue=useMemo(()=>heavyStuff(counter),[counter]);

  /*useEffect(()=>{
    heavyStuff(counter);
  },[counter]);*/


  const [show, setShow] = useState(true)
  
    return (
    <>
    
        <h1>Counter: <small>{counter}</small>
        
        
        </h1>

        <button className='btn btn-primary'
        onClick={()=> increment()}
        >+1</button>

        <button
        className='btn btn-outline-primary'
        onClick={()=>setShow(!show)}
        >Show/Hide {JSON.stringify(show)}</button>
        
    </>
  )
}

export default MemoHook