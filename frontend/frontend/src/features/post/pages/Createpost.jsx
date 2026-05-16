import React, { useRef, useState } from 'react'
import '../style/createpost.scss'
import {usePost} from '../hooks/usepost'
import {  useNavigate } from 'react-router'

function Createpost() {
    const [caption,setcaption] = useState("")
    const postImageinput = useRef(null)
    const {loading,handlecreatepost} = usePost()
    const navigate = useNavigate()

async function handlesubmit(e){
e.preventDefault()
const file = postImageinput.current.files[0];
console.log(file);
 await handlecreatepost(file,caption)
 navigate('/')
}
if(loading){
  return <main><h1>creating post</h1></main>
}


  return (
    <main className='create-post-page'>
      <div className="form-container">
        
        <h1>Create post</h1>

        <form onSubmit={handlesubmit}>
          <label  className='post-image-label' htmlFor="postImage">
            Select image
          </label>

          <input hidden type="file"ref={postImageinput} name='postImage' id='postImage' />

          <input value = {caption}
          onChange={(e)=>{setcaption(e.target.value)}}
            type="text" 
            name='caption' 
            id='caption' 
            placeholder='Enter Caption' 
          />

          <button className='button primary-button'>
            Create post
          </button>
        </form>

      </div>
    </main>
  )
}

export default Createpost