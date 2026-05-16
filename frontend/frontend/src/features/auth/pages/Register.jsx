import React, { useState } from 'react'
import { Link ,useNavigate} from 'react-router'
import { useAuth } from '../hooks/useauth'


function Register() {
  
const [username,setusername] = useState("")
const [email,setemail] = useState("")
const [password,setpassword] = useState("")
const {loading,handleRegister} = useAuth()

 const navigate = useNavigate();

async function handlesubit(e) {
 e.preventDefault()
 handleRegister(username, email, password).then(res => {
     console.log(res)
      navigate('/')
 })
}
if(loading){
  return (<main><h1>Loading.....</h1></main>)
}

  return (
   <main>
   <div className='form-container'>
     <h1>Register</h1>
        <form onSubmit={handlesubit}>
          <input 
          onInput={(e)=>{setusername(e.target.value)}}
          type="text"name = "username"
          placeholder="enter username" />


         <input
         onInput={(e)=>{setemail(e.target.value)}}
          type="text" name="email"
          placeholder="email"/>

          <input
          onInput={(e)=>{setpassword(e.target.value)}}
           type="text" name="password"placeholder="enter password"/>
          <button type="submit">Register</button>
        </form>
        <p>Alreay have account?<Link className = 'toggleform'to = '/login'>Login</Link></p>
      </div>
   </main>
  )
}

export default Register 
