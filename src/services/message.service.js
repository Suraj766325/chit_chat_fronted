import api from "./api";
import store from "../store/store";

async function getDbMessage(obj){
    try{
        const token=store.getState().auth.accessToken;
        const result=await api.post('/message/getDbMessage',obj,{
            headers:{
                'Authorization':`Bearer ${token}`
            }
        })
        return result
    }
    catch(err){
        throw err
    }
}

async function createDbImage(obj){
    try{
        const token=store.getState().auth.accessToken;
        const result=await api.post('/message/createDbImage',obj,{
            headers:{
                'Authorization':`Bearer ${token}`
            }
        })
        return result
    }
    catch(err){
        throw err
    }
}


export {
    getDbMessage,
    createDbImage
}