import { createSlice } from "@reduxjs/toolkit";


const authSlice = createSlice({
    name:"auth",
    initialState:{
        token:localStorage.getItem('token'),
        role:localStorage.getItem('role'),
        error:null
    },
    reducers:{
        loginSuccess:(state, action)=>{
            state.token = action.payload.token;
            state.role = action.payload.role;
            state.error = null;

            localStorage.setItem('token',action.payload.token);
            localStorage.setItem('role', action.payload.role);
        },

        loginFailure:(state, action)=>{
            state.error= action.payload;
        },
        logout:(state)=>{
            localStorage.clear();
            state.token=null;
            state.role=null;
        }

    }
});

export const {loginSuccess, loginFailure, logout} = authSlice.actions;

export default authSlice.reducer;