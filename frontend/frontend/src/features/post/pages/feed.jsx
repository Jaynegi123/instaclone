import React from 'react'
import '../style/feed.scss'
import Post from '../components/Post'
import {usePost}from '../hooks/usepost'
import { useEffect } from 'react'
import Nav from '../../shared/components/Nav'


function Feed() {

  const { loading, feed, handlegetfeed } = usePost();

  useEffect(() => {
       handlegetfeed();
  }, [handlegetfeed]);

if(loading || !feed){
  return(<main><h1>feed loading</h1></main>)
}

  return (
    <div className='feed-page'>
      <Nav/>
      <div className='feed'>
        <div className="posts">
         {feed.map(post => {
          return <Post key={post._id} user={post.users} post={post} />
         })}
        </div>
      </div>
    </div>
  )
}

export default Feed