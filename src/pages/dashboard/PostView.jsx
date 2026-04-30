import { useNavigate, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";

const PostView = () => {

    const {id} = useParams();

    const [post,setPost] = useState([]);
    const navigate = useNavigate();

    const getPostView = async () => {
        try{
       const response = await axios.get(`http://127.0.0.1:3000/post/${id}`,{
        withCredentials : true
       });

        setPost(response.data)
      
       
    }catch(err){
            console.log(err)
        }
}

useEffect(() => {
        getPostView()
},[id])



    return(
        <div>
        <div className="min-h-screen flex flex-col bg-gray-50">
       <Navbar/>
    
       <main className="flex-1 flex justify-center px-4 py-10">
    
    <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-md p-8">

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {post?.title}
        </h1>

        {/* Meta */}
        <div className="text-sm text-gray-500 mb-6">
            Description: {post?.description}
        </div>

        {/* Footer action */}
        <div className="absolute bottom-6 right-6">
            <button 
                onClick={() => navigate('/')} 
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            >
                Back
            </button>
        </div>

    </div>

</main>
      
        <Footer/>
        </div>
    
            </div>
    )
}


export default PostView;