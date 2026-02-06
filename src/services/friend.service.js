import store from "../store/store";
import api from "./api";
async function getFriend(){
    const token = store.getState().auth.accessToken;
    try{
        const result=await api.get('/friend/getFriend',{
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
    getFriend
}