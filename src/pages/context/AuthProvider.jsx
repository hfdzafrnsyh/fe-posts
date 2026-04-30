import axios from "axios";
import { useEffect, useState } from "react"
import {AuthContext} from "./AuthContext";

const AuthProvider = ({children}) => {

    const [user, setUser ] = useState(null);
    const [loading , setIsloading] = useState(true);


    useEffect(() => {

        
        axios.get('http://127.0.0.1:3000/user/me',{
                withCredentials : true
            }).then(res => setUser(res.data))
            .catch(err => setUser(null))
            .finally(() => setIsloading(false))



    },[])


    return(
        <AuthContext.Provider value={{user,setUser,loading}}>
            {children}
        </AuthContext.Provider>
    )

}

export default AuthProvider;