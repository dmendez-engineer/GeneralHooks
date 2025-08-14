import React, { memo } from 'react'
import useCounter from '../hooks/useCounter'

const Small = ({value}) => {
  
  
    console.log("Me volvi a generar");


    return (
    <small>{value}</small>
  )
}

export default Small