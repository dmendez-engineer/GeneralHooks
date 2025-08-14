import { useState } from 'react';



const useCounter=(initialValue=10)=> {

    const [counter, setCounter] = useState(initialValue);

    const increment=()=>{

        setCounter(counter+1);
    }

    const decrement=()=>{

     /*   if(counter==1){
            alert('Esta en el minimo');
            return;
        }*/
        setCounter(counter-1);
    }
    const reset=()=>{
        setCounter(initialValue);
    }

return{
    counter:counter,
    increment:increment,
    decrement:decrement,
    reset:reset
}

}

export default useCounter