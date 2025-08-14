import { useEffect, useState } from "react"
import { Message } from "./Message";
import { UseForm } from "../hooks/useForm";


export const SimpleForm = () => {
    
    
    const {formState,onInputChange}=UseForm({
            username:'',
            email:'',
        })


    useEffect(()=>{
        console.log('useEffect');
    },[formState]);


    useEffect(() => {
      
        


      return () => {
        
      }
    }, [])
    


    
    
    return (
        <>
            <h1>Simple Form</h1>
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
            type="text" 
            className="form-control mt-2" 
            placeholder="email"
            name="email"
            value={email}
            onChange={(e)=>onInputChange(e)}

            
            />

            <button className="btn btn-primary">Submit</button>
        
            {(username ==='ddmendez2') && <Message/>}
        
        </>        
    )
}