import { configureStore } from "@reduxjs/toolkit";
import auth from './authSlice.js'
import chat from './chatSlice.js'
const store=configureStore({
    reducer:{
        auth,
        chat,
    }
})
export default store