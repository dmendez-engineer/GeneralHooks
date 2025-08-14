import { useEffect, useState } from "react";


const localCache={



}

export const useFetch = (url) => {

    if(localCache[url]){
        console.log('Usando cache');

        setState({
            data:localCache[url],
            setLoadingState:false,
            hasError:false,
            errorMessage:null
        })

        return;
    }

    
    const [state, setState] = useState({
        data:null,
        isLoading:true,
        hasError:false,
        errorMessage:null
    });
    
    
    
    useEffect(() => {
        getFech();

        

    },[url]);

    const setLoadingState=()=>{
        setState({
            data:null,
            isLoading:true,
            hasError:false,
            errorMessage:null
        })
    }

    const getFech=async()=>{
        
        setLoadingState();

        const respo=await fetch(url);    
        
        
        if(!respo.ok){
            setState({
                data:null,
                isLoading:false,
                hasError:true,
                errorMessage:{
                    code:respo.status,
                    message:respo.statusText
                }
                
                
            });
        return;
        }
        else{
        
        const data=await respo.json();
            setState({
                data:data,
                isLoading:false,
                hasError:false,
                errorMessage:null
            });
        }
 
        //almacenar en cache
        localCache[url]=data;
        

    
    }

    return{
        
        data:state.data,
        isLoading:state.isLoading,
        hasError:state.hasError
    }

}