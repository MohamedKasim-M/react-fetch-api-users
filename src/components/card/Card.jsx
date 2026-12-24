import React from 'react'

const Card = ({person}) => {
  return (
    <>
    <div className= 'card'>
      <div className='card-content'>

        <h3>{person.name}</h3>
        <p><strong>Email :</strong>{person.email}</p>
        <p><strong>Address :</strong>{person.address.city}</p>
        <p><strong>Phone :</strong>{person.phone}</p>

      </div>
    </div>
      
    </>
  )
}

export default Card