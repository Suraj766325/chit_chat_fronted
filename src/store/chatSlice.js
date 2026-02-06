import { createSlice } from "@reduxjs/toolkit"

const chatSlice=createSlice({
    name:'chat',
    initialState:{
        friends:[],
        onlineFriends:[],
    },
    reducers:{
        setFriends:((state,action)=>{state.friends=action.payload}),
        setOnlineFriends:((state,action)=>{state.onlineFriends=action.payload})
    }
})

export default chatSlice.reducer
export const {setFriends,setOnlineFriends}=chatSlice.actions