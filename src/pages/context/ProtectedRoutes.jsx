import { useContext } from "react"
import {AuthContext} from "./AuthContext"
import { Navigate} from "react-router-dom";

const ProtectedRoutes = ({children}) => {

    const { user,loading } = useContext(AuthContext);

    if(loading) return <p>Loading</p>
    if(!user){
       return <Navigate to='/login'/>
    }

    return children;

}

export default ProtectedRoutes;