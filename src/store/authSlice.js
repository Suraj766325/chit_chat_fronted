import { createSlice } from "@reduxjs/toolkit";

const authSlice=createSlice({
    name:'auth',
    initialState:{
        isAuthenticated:false,
        user:null,
        accessToken:null
    },
    reducers:{
        login:(state,action)=>{state.isAuthenticated=true,state.user=action.payload.user,state.accessToken=action.payload.accessToken},
        logout:(state)=>{state.isAuthenticated=false,state.user=null,state.accessToken=null}
    }
})

export default authSlice.reducer
export const {login,logout}=authSlice.actions