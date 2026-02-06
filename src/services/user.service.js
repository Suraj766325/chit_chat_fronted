import { CiTrophy } from "react-icons/ci";
import api from "./api";


async function registerUser(obj){
    try{
        const result=await api.post(`/user/registerUser`,obj)
        return result
    }
    catch(err){
        throw err
    }
}

async function loginUser(obj){
    try{
        const result=await api.post('/user/loginUser',obj)
        return result
    }
    catch(err){
        throw err
    }
}

async function logoutUser(){
    try{
        const result=await api.get('/user/logoutUser')
        return result
    }
    catch(err){
        throw err
    }
}

async function refreshUser(){
    try{
        const result=await api.get('/user/refreshUser')
        return result
    }
    catch(err){
        throw err
    }
}

export {
    registerUser,
    loginUser,
    logoutUser,
    refreshUser
}