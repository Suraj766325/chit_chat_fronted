import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { registerUser } from '../services/user.service'
import { useDispatch } from 'react-redux'
import { login } from '../store/authSlice'

function Register() {
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [confirmPassword,setConfirmPassword]=useState('')
  const [file,setFile]=useState(null)
  const navigate=useNavigate()
  const dispatch=useDispatch()
  const handleSubmit=(e)=>{
    e.preventDefault()
    const fd=new FormData()
    fd.append('avatar',file)
    fd.append('name',name)
    fd.append('email',email)
    fd.append('password',password)
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");    
      return;
    }
    if(!file){
      toast.error('image is required')
      return;
    }

    //axios call
    ;(async function(){
      try{
        const result=await registerUser(fd)
        const {message,data}=result.data
        toast.success(message)
        dispatch(login({
          user:{
            name:data.name,
            email:data.email,
            avatar:data.avatar
          },
            accessToken:data.accessToken
        }))
        navigate('/')
      }
      catch(err){
        toast.error(err.response?.data?.message || 'user registration failed')
      }
    })()

  }
  return (
    <>
    <div className='w-screen h-screen flex justify-center items-center'>
        <div className='bg-blue-900 text-white px-3 py-2 w-80'>
            <h1 className='text-center text-2xl font-bold'>Register</h1>
            <form onSubmit={handleSubmit} className='flex flex-col gap-1'>
                <label htmlFor="userName">User Name</label>
                <input type="text" className='bg-blue-950 outline-none px-3 py-1' value={name} onChange={(ele)=>{setName(ele.target.value)}} placeholder='User Name' id='userName' required/>
                <label htmlFor="email">Email</label>
                <input type="email" className='bg-blue-950 outline-none px-3 py-1' value={email} onChange={(ele)=>{setEmail(ele.target.value)}} placeholder='Email' id='email' required/>
                <label htmlFor="password">Password</label>
                <input type="password" className='bg-blue-950 outline-none px-3 py-1'value={password} onChange={(ele)=>{setPassword(ele.target.value)}}  placeholder='Password' id='password' required/>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input type="password"  className='bg-blue-950 outline-none px-3 py-1' value={confirmPassword} onChange={(ele)=>{setConfirmPassword(ele.target.value)}}  id="confirmPassword" placeholder='Confirm Password' required/>
                <div className='flex gap-2'>
                  <input type="file"  id="img" className='rounded-full hidden'  onChange={(ele)=>{setFile(ele.target.files[0])}} />
                  {file?(<img src={URL.createObjectURL(file)} className='w-10 h-10 rounded-full'/>):(<label className='w-10 h-10 rounded-full border-1' htmlFor='img'></label>)}
                  <div className='flex items-center'><label htmlFor="img" className='px-2 py-1 rounded-lg bg-blue-950 inline-block' >Select Image</label></div>                
                </div>
                <button type="submit" className='text-center bg-black py-1 hover:bg-gray-800'>Register</button>
            </form>
            <button onClick={()=>{navigate('/login')}} className='text-center my-1 w-full'>Login Your Account</button>
        </div>
    </div>
    </>
  )
}

export default Register