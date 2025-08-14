import { useState } from "react";


export const UseForm = (initialForm={}) => {


      /*  {
            username:'',
            email:'',
            password:''
    
        }*/

     const [formState, setFormState] = useState(initialForm);
    
        const onInputChange=(e)=>{
            const {name,value}=e.target;
            
            
            setFormState({
                ...formState,
                [name]:value
            })
        }


        const onResetForm=()=>{

                setFormState(initialForm);

        }

    return{
        formState:formState,
        onInputChange:onInputChange,
        onResetForm:onResetForm
    }
}