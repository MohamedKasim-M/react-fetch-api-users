import React, { useEffect, useState } from 'react'
import './App.css'
import Card from './components/card/Card.jsx'

const App = () => {

const [users,setUsers] = useState([])
const [loading,setLoading] = useState(false)

   useEffect( () => {
    async function fetchUsers() {
      try {
        setLoading(true)
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        console.log(data)
        setUsers(data)
      }
      catch(error) {
        console.log(error)
      }
      finally{
        setLoading(false)
      }
    }
    fetchUsers()
}, [])

if(loading) return <h3>Loading...</h3>

  return (
    <>
      
      <h1>Users List</h1>

      <div className='container'>
         {
         users.map((user) => {
            return <Card person = {user} key={user.id} />
         })
        }

      </div>
   </>
  )
}

export default App