import React from 'react'
import Receiver from './Receiver';

const Sender = ({appObjData}) => {

   const data = "Mudassir"; 

   return (
    <div>
      Sender

      <Receiver mudassirData = {data}/>

      <br />

      <p className='bg-blue-600'>{appObjData.name}</p>
    </div>
  )
}

export default Sender
