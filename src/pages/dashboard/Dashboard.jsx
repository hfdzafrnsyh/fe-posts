import { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Sidebar from "../sidebar/Sidebar";

export default function Dashboard() {

    const [posts , setPosts] = useState([]);
    const {user,setUser} = useContext(AuthContext);
    const navigate = useNavigate();

    const getPost = async () => {
        try{
            const response = await axios.get('http://127.0.0.1:3000/post/all',{
                withCredentials : true
            });
            console.log(response.data);
            setPosts(response.data.data);
            console.log(user);
        }catch(err){
            console.log(err)
        }
    }

    useEffect(() => {

        getPost()

    },[])


    const handleEdit = async  (id) => {
        try{
            
            navigate(`/post/${id}/edit`)

        }catch(err){
            console.log(err)
        }
    }


    const handleDetail = async  (id) => {
        try{
         
            navigate(`/post/${id}`);
        }catch(err){
            console.log(err)
        }
    }


    const handleDelete = async  (id) => {
        try{

            const response = await axios.delete(`http://127.0.0.1:3000/post/${id}/delete`,{
                withCredentials : true
            });
            setPosts((prev) => prev.filter((post) => post.id !== id));
       
        }catch(err){
            console.log(err)
        }
    }

    const [openModal ,setOpenModal] = useState(false)
    const {register,handleSubmit,reset,formState : {errors,isSubmitting}} = useForm();


    const onSubmit = async (data) => {
          try{
        
            const response = await axios.post('http://127.0.0.1:3000/post/add',data,{
              withCredentials : true,
              headers: {
                'Content-Type': 'application/json'
            }
            });
        
            await getPost();

            setOpenModal(false)
            reset()

          }catch(err){
            console.log(err)
        }
    }

    const handleReset = () => {
      setOpenModal(false)
      reset();
    }

  return (
        <div>

<Navbar/>

<div className="min-h-screen flex bg-gray-100">
  
  <Sidebar/>

{/* Main Content */}
<main className="flex-1 p-6">
  <h1 className="text-2xl font-bold mb-6">Posts</h1>

    <button 
    onClick={() => setOpenModal(true)}
        class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 mb-10 transition">
        Add Post
    </button>

  <div className="bg-white shadow rounded-lg overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-gray-200 text-gray-700">
        <tr>
          <th className="p-3">Title</th>
          <th className="p-3">Author</th>
          <th className="p-3">Action</th>
        </tr>
      </thead>

      <tbody>
        {posts.map((post) => (
          <tr key={post.id} className="border-t hover:bg-gray-50">
            <td className="p-3 font-medium">{post.title}</td>
            <td className="p-3">{post.user.name}</td>
            <td className="p-3 space-x-2">
              <button onClick={() => handleDetail(post.id)}className="text-blue-600 hover:underline">Detail</button>
              <button onClick={() => handleEdit(post.id)}className="text-blue-600 hover:underline">Edit</button>
              <button onClick={() => handleDelete(post.id)} className="text-red-600 hover:underline">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</main>

</div>


        {
          openModal && 
          <div class="fixed inset-0 flex items-center justify-center z-50">
              
              <div class="absolute inset-0 bg-black/50"></div>
      
              <div class="relative bg-white w-full max-w-md rounded-2xl shadow-lg p-6 z-10">
      
                  <h2 class="text-xl font-bold mb-4">
                      Create Post
                  </h2>
      
                  <form onSubmit={handleSubmit(onSubmit)}>
      
                      <div class="mb-4">
                          <label class="block text-sm text-gray-600 mb-1">
                              Title
                          </label>
                          <input
                              type="text"
                              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            {...register('title',{required : 'Title Required'})}
                        />
                                {errors.title && (
                              <p className="text-red-500 text-sm mt-1">
                                  {errors.title.message}
                              </p>
                    )}
                      </div>
      
                      <div class="mb-4">
                          <label class="block text-sm text-gray-600 mb-1">
                              Description
                          </label>
                          <textarea
                              rows="3"
                              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              {...register('description',{required : 'Description Required'})}
                        ></textarea>
                                {errors.description && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.description.message}
                    </p>
                    )}
                      </div>
      
                      <div class="flex justify-end space-x-2 mt-6">
                          <button
                          onClick={() => handleReset()}
                              type="button"
                              class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
                              Cancel
                          </button>
      
                          <button
                              type="submit"
                              class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                              Save
                          </button>
                      </div>
      
                  </form>
              </div>
          </div>
      
        }

<Footer/>

        </div>
  );
}
