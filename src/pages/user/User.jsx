import { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Sidebar from "../sidebar/Sidebar";

export default function User() {


    const { user } = useContext(AuthContext);



    const [users,setUsers] = useState([]);

    const getUsers = async () => {

        try{

            const response = await axios.get('http://127.0.0.1:3000/user/all',{
                withCredentials : true
            });
            console.log(response.data);
            setUsers(response.data.data)

        }catch(err){
            console.log(err)
        }

    }


    useEffect(() => {
        getUsers()
    },[])

  return (
        <div>

<Navbar/>

<div className="min-h-screen flex bg-gray-100">
  
  <Sidebar/>

{/* Main Content */}
<main className="flex-1 p-6">
  <h1 className="text-2xl font-bold mb-6">Users</h1>


  <div className="bg-white shadow rounded-lg overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-gray-200 text-gray-700">
        <tr>
          <th className="p-3">Name</th>
          <th className="p-3">Email</th>
        
        </tr>
      </thead>

      <tbody>
        {users?.map((usr) => (
          <tr key={usr.id} className="border-t hover:bg-gray-50">
            <td className="p-3 font-medium">{usr.name}</td>
            <td className="p-3">{usr.email}</td>
         
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</main>

</div>

<Footer/>

        </div>
  );
}
