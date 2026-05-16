// src/App.jsx
import AppRoutes from "./Approute"
import './style.scss'
import { AuthProvider } from "./features/auth/AuthContext"
import { PostContextProvider } from "./features/post/postcontext/postcontext"
function App() {

  return (
  <AuthProvider>
    <PostContextProvider>
      <AppRoutes />
    </PostContextProvider>
  </AuthProvider>
 
)}

export default App
