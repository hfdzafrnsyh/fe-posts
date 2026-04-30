import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../sidebar/Sidebar";

const PostDetail = () => {

    const {id} = useParams();
    const [post ,setPost] = useState(null);
    const navigate = useNavigate();

    const getPostDetail = async () => {
            try{
           const response = await axios.get(`http://127.0.0.1:3000/post/${id}`,{
            withCredentials : true
           });

            console.log(response.data);
            setPost(response.data)
          
           
        }catch(err){
                console.log(err)
            }
    }

    useEffect(() => {
            getPostDetail()
    },[id])


    console.log(post)

    const handleEdit = async (id) => {
        navigate(`/post/${id}/edit`);
    }



    return(
     <div>
        <Navbar/>
        <div className="min-h-screen flex bg-gray-100">
  
        <Sidebar/>

                {/* Main Content */}
        <main className="flex-1 p-6 flex justify-center items-start mt-20" >
                    
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-8">

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
        {post?.title}
        </h1>

        {/* Meta */}
        <div className="text-sm text-gray-500 mb-6">
        Description: {post?.description}
        </div>



        {/* Footer action */}
        <div className="mt-8 flex justify-end space-x-3">
        <button onClick={() => navigate('/home')} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition">
            Back
        </button>

        <button onClick={() => handleEdit(post.id)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
            Edit Post
        </button>
        </div>

</div>
 
</main>

     </div>
     <Footer/>
  
     </div>
  
    )
}

export default PostDetail;