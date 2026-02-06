import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../services/user.service'
import { useDispatch } from 'react-redux'
import { login } from '../store/authSlice'
import toast from "react-hot-toast";


function Login() {
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const navigate=useNavigate()
  const dispatch=useDispatch()
  const handleSubmit=(e)=>{
    e.preventDefault()  
    //axios call 
    const obj={
      email,
      password
    }
    ;(async function(){
      try{
        const result=await loginUser(obj)
        const {message,data}=result.data
        toast.success(message)
        dispatch(login({
          user:{
            name:data.name,
            email:data.email,
            avatar:data.avatar,
            _id:data._id
          },
          accessToken:data.accessToken
        }))
        navigate('/')
      }catch(err){
        toast.error(err.response?.data?.message || 'user Login failed')
      }
    })()
  }
    
  return (
    <>
    <div className='w-screen h-screen flex justify-center items-center'>
        <div className='bg-blue-900 text-white px-3 py-2 w-80'>
            <h1 className='text-center text-2xl font-bold'>Login</h1>
            <form onSubmit={handleSubmit} className='flex flex-col gap-1'>
                <label htmlFor="email">Email</label>
                <input type="email" className='bg-blue-950 outline-none px-3 py-1' value={email} onChange={(ele)=>{setEmail(ele.target.value)}} placeholder='Email' id='email' required/>
                <label htmlFor="password">Password</label>
                <input type="password" className='bg-blue-950 outline-none px-3 py-1'value={password} onChange={(ele)=>{setPassword(ele.target.value)}}  placeholder='Password' id='password' required/>
                <button type="submit" className='text-center bg-black py-1 hover:bg-gray-800 my-1'>Login</button>
            </form>
            <button onClick={()=>{navigate('/register')}} className='text-center my-1 w-full'>Don't have an account</button>
        </div>
    </div>
    </>
  )
}

export default Login