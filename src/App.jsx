import './App.css'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/auth/Login'
import Dashboard from './pages/dashboard/Dashboard'
import ProtectedRoutes from './pages/context/ProtectedRoutes'
import PostDetail from './pages/dashboard/PostDetail'
import EditPost from './pages/dashboard/EditPost'
import PostView from './pages/dashboard/PostView'
import Register from './pages/auth/Register'
import User from './pages/user/User'

function App() {


  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/post/:id/view' element={<PostView/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/home' element={
        <ProtectedRoutes>
          <Dashboard/>
        </ProtectedRoutes>
      }/>

<Route path='/user' element={
        <ProtectedRoutes>
          <User/>
        </ProtectedRoutes>
      }/>


  <Route path='/post/:id' element={
        <ProtectedRoutes>
          <PostDetail />
        </ProtectedRoutes>
      }/>

<Route path='/post/:id/edit' element={
        <ProtectedRoutes>
          <EditPost />
        </ProtectedRoutes>
      }/>
  
    </Routes>
    
  )
}

export default App
