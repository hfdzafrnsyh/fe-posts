import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../sidebar/Sidebar";
import Footer from "../components/Footer";
import { useForm } from "react-hook-form";

const EditPost = () => {
    
    const {id} = useParams();

    const [post ,setPost] = useState(null);
    const navigate = useNavigate();

    const getPostEdit = async () => {
        
            try{

            const response = await axios.get(`http://127.0.0.1:3000/post/${id}`,{
                withCredentials : true
            });

            setPost(response.data)
            // console.log(response.data);
          
           
        }catch(err){
                console.log(err)
            }
    }

    useEffect(() => {
            getPostEdit()
    },[id])

    
    const {register,handleSubmit,reset,formState:{errors,isSubmitting}} = useForm();

    const onSubmit = async (data) => {
     
        try{

            const response = await axios.put(`http://127.0.0.1:3000/post/${id}/update`,data,{
                withCredentials : true
            });

        
            console.log(response.data);
        
            navigate('/home')
           
        }catch(err){
                console.log(err)
            }
    }


    useEffect(() => {
            if(post){
                reset({
                    title : post.title,
                    description : post.description
                })
            } 
    },[post])

    return(
        <div>
           <Navbar/>
           <div className="min-h-screen flex bg-gray-100">
     
           <Sidebar/>
   
                   {/* Main Content */}
           <main className="flex-1 p-6 flex justify-center items-start mt-20" >
           <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-8">

{/* Heading */}
<h1 className="text-2xl font-bold text-gray-800 mb-6">
    Edit Post
</h1>

{/* Title */}
<div className="mb-4">
    <label className="block text-sm text-gray-600 mb-1">
        Title
    </label>
    <input
        type="text"
        name="title"
        required
        {...register('title',{required : 'Title Required'})}
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
            {errors.title && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.title.message}
                    </p>
                    )}
</div>

{/* Description */}
<div className="mb-6">
    <label className="block text-sm text-gray-600 mb-1">
        Description
    </label>
    <textarea
        name="description"
        rows="4"
        required
        {...register('description',{required : 'Description Required'})}
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
            {errors.description && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.description.message}
                    </p>
                    )}
</div>

        {/* Footer action */}
        <div className="mt-8 flex justify-end space-x-3">

            <button 
            onClick={() => navigate('/home')}
                type="button"
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            >
                Back
            </button>

            <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
                Update
            </button>

        </div>

</form>
    
   </main>
   
        </div>
        <Footer/>
     
        </div>
     
       )

}

export default EditPost;