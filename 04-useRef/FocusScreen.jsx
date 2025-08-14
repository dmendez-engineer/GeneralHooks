import React, { useRef } from 'react'

const FocusScreen = () => {
  
    const inputRef = useRef();
  
    const OnClick=()=>{
        console.log(inputRef);
        inputRef.current.select();
    }
return (
    <>
    
    <h1>FocusScreen</h1>

    <hr/>

    <input 
    ref={inputRef}
    type="text" 
    placeholder='Ingrese su nombre' 
    className='form-control' />
    
    <button className='btn btn-primary mt-2'
    onClick={()=>OnClick()}
    
    >Set Focus</button>

    
    </>
  )
}

export default FocusScreen