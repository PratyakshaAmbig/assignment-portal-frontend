import { createSlice } from "@reduxjs/toolkit";

const assignmentSlice = createSlice({
    name:"assignment",
    initialState:{
        list:[]
    },
    reducers:{
        setAssignments:(state,action)=>{
            state.list=action.payload
        }
    }
})

export const {setAssignments} = assignmentSlice.actions;

export default assignmentSlice.reducer;