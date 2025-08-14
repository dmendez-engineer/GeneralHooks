import { useEffect, useState } from "react"
import { Message } from "./Message";
import { UseForm } from "../hooks/useForm";


export const SimpleFormWithCustomHook = () => {
    
    
   const {formState,onInputChange,onResetForm}=UseForm({
            username:'',
            email:'',
            password:''
    
        });

        const{username,email,password}=formState

    useEffect(()=>{
        console.log('useEffect');
    },[formState]);


    useEffect(() => {
      
        


      return () => {
        
      }
    }, [])
    


    
    
    return (
        <>
            <h1>Simple Form With Custom HOOK</h1>
            <hr/>



            <input 
            type="text" 
            className="form-control" 
            placeholder="Username"
            name="username"
            value={username}
            onChange={(e)=>onInputChange(e)}
            />
            
            <input 
            type="email" 
            className="form-control mt-2" 
            placeholder="email"
            name="email"
            value={email}
            onChange={(e)=>onInputChange(e)}

            
            />

               <input 
            type="password" 
            className="form-control mt-2" 
            placeholder="password"
            name="password"
            value={password}
            onChange={(e)=>onInputChange(e)}

            
            />

            <button onClick={()=>onResetForm()} className="btn btn-primary mt-2">Reset Form</button>
        
          
        
        </>        
    )
}