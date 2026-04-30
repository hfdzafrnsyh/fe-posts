import axios from "axios";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
   
    const {register, handleSubmit,formState: {errors,isSubmitting}} = useForm();
    const [errorMessage, setErrorMessage] = useState('');

    const {user,setUser} = useContext(AuthContext);
    
    const navigate = useNavigate()

    const submit = async (data) => {
        setErrorMessage('')
        try{
            const response = await axios.post('http://127.0.0.1:3000/auth/login',data,{
                withCredentials : true
            });

            const res = await axios.get('http://127.0.0.1:3000/user/me',{
                withCredentials : true
            })

            setUser(res.data)
            navigate('/home')

        }catch(err) {
            console.log(err)
            setErrorMessage('Email or Password Invalid')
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
              Sign In
            </button>
          </form>
  
          {/* Footer */}
          <p className="text-sm text-center text-gray-500 mt-6">
            Don't have an account?{" "}
            <a href="/register" className="text-indigo-600 hover:underline">
              Register
            </a>
          </p>
        </div>
      </div>
    );
  }