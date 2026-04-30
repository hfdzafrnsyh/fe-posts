import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

    const {user,setUser} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {

        const res = await axios.post('http://127.0.0.1:3000/auth/logout',{},{
            withCredentials : true
        })

        setUser(null)
        navigate('/')


    }


    return(
        <div>
               {/* Navbar */}
      <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center">
        <div className="font-bold text-lg">MyBlog</div>
        <div className="space-x-4 text-sm">
          <a href="/home" className="hover:underline">Home</a>
            {
                user ?  <button 
                onClick={() =>  handleLogout()}
                className="hover:underline">Logout</button> :  <a href="/login" className="hover:underline">Login</a>
            }

        </div>
      </nav>
        </div>
    )
}

export default Navbar;