import { useContext, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import axios from "axios";
import { AuthContext } from "./context/AuthContext";
import { useNavigate } from "react-router-dom";


const Home = () => {
    

    const [posts , setPosts] = useState([]);
    const {user} = useContext(AuthContext);
    const navigate = useNavigate();

    const getPost = async () => {
        try{
            const response = await axios.get('http://127.0.0.1:3000/post/all');
            console.log(response.data);
            setPosts(response.data.data);
            
        }catch(err){
            console.log(err)
        }
    }

    useEffect(() => {

        getPost()

    },[])


    const handleView = (id) => {
        navigate(`/post/${id}/view`);
    }

    return(
        <div>
    <div className="min-h-screen flex flex-col bg-gray-50">
   <Navbar/>

{/* Content */}
<main className="flex-1 max-w-6xl mx-auto w-full px-4 py-10">
  <h1 className="text-2xl font-bold mb-6">Posts</h1>

  <div className="grid grid-cols-4 gap-4">
    {posts.map((post) => (
      <div
        key={post.id}
        onClick={() => handleView(post.id)}
        className="bg-white shadow-sm cursor-pointer border rounded-lg p-4 hover:shadow-md transition"
      >
        <h2 className="text-lg font-medium text-gray-800">
          {post.title}
        </h2>
      </div>
    ))}
  </div>
</main>
  
    <Footer/>
    </div>

        </div>
    )
}



export default Home;