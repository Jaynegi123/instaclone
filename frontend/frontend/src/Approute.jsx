// src/AppRoutes.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './features/auth/pages/Login'
import Register from './features/auth/pages/Register'
import Feed from './features/post/pages/feed'
import Createpost from './features/post/pages/Createpost'


function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Feed/>}/>
        <Route   path = '/createpost' element ={<Createpost/>} />


      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
