import {Navigate} from 'react-router-dom'
import {useAuth} from '../context/AuthContext'

function ProtectedRoute({children, role}){
  const {user, token} = useAuth();
  if(!user || !token) return <Navigate to = "/login"/>
  if(role && user.role !== role) return <Navigate to = "/dashboard"/>
  return children;}

export default ProtectedRoute;