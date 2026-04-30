import axios from "axios";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
   
    const {register, handleSubmit,formState: {errors,isSubmitting}} = useForm();
    const [errorMessage, setErrorMessage] = useState('');

    const {user,setUser} = useContext(AuthContext);
    
    const navigate = useNavigate()

    const submit = async (data) => {
        setErrorMessage('')
        try{
            const response = await axios.post('http://127.0.0.1:3000/auth/register',data,{
                withCredentials : true
            });

            const res = await axios.get('http://127.0.0.1:3000/user/me',{
                withCredentials : true
            })

            setUser(res.data)
            navigate('/home')


        }catch(err) {
            console.log(err)
            setErrorMessage('Server Error')
        }


    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="w-full max-w-md bg-white shadow-md rounded-2xl p-8">
          
          {/* Title */}
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
            Login
          </h1>

          <div>
                {
                    setErrorMessage ?  <p className="text-red-500 text-center text-sm">{errorMessage}</p> : ''
                }
          </div>
  
          {/* Form */}
          <form onSubmit={handleSubmit(submit)} className="space-y-4">
            
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('email',{required : 'Email Required'})}
              />

        {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.email.message}
                    </p>
                    )}

            </div>


              {/* Name */}
              <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="your name"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('name',{required : 'Name Required'})}
              />

        {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                    </p>
                    )}

            </div>
  
            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                {...register('password',{required : 'Password Required'})}
             />
                 {errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.password.message}
                    </p>
                    )}
            </div>
  
            {/* Button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Create
            </button>
          </form>
  
          {/* Footer */}
          <p className="text-sm text-center text-gray-500 mt-6">
        
            <a href="/login" className="text-indigo-600 hover:underline">
                    Back
            </a>
          </p>
        </div>
      </div>
    );
  }