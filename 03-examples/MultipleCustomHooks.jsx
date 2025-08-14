import React from "react"
import { useFetch} from "../hooks/useFetch"
import useCounter from "../hooks/useCounter";
import LoadingMessage from "./LoadingMessage";
import PokemonCard from "./PokemonCard";



export const MultipleCustomHooks = () => {


    const {counter,increment,decrement}=useCounter(1);
    
    const {data,isLoading,hasError}=useFetch(`https://pokeapi.co/api/v2/pokemon/${counter}`);

    
    return (
        <>
        
        
        {isLoading && <LoadingMessage/>}


            <h2>Informacion  de los pokemones</h2>
            
            {
                isLoading?<LoadingMessage/>:
                <PokemonCard
                {
                    ...data
                }
                />
            }
            

            <hr/>

            <button onClick={()=>counter > 1 ? decrement() : null} className="btn btn-primary mt-2 mr-2">Anterior</button>
            <button onClick={()=>increment()} className="btn btn-primary mt-2 mr-2">Siguiente</button>
        
        </>
    )
}