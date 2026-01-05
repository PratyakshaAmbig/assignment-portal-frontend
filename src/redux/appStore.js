import { configureStore } from "@reduxjs/toolkit";
import authReducer from './authSlice.js';
import assignmentReducer from './assignmentSlice.js';


const appStore = configureStore({
    reducer:{
        auth:authReducer,
        assignment: assignmentReducer,
    }
})

export default appStore;