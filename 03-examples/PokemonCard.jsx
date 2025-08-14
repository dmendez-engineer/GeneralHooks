import React from 'react'

const PokemonCard = ({id,name,sprites=[]}) => {

    console.log("Desde Pokemon Card");
    console.log(sprites);

    return (
    <section style={{height:200}}>
        
        <h2 className='text-capitalize'># {id} - {name}</h2>
        

        {/*imagenes*/}
        <div>
            <img style={{height: 100, height:200}} src={sprites.front_default}/>

            <img style={{height: 100, height:200}} src={sprites.back_default}/>
        </div>

    </section>
  )
}

export default PokemonCard