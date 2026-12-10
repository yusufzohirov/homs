import { createSlice } from "@reduxjs/toolkit";
import { getData, getUsers } from "../api/api";

export const todoSlice=createSlice({
    name:"todo",
    initialState:{
        data:[],
        users:[],
        page:0
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(getData.fulfilled, (state,action)=>{
            state.data=action.payload.data
            state.page=action.payload.page
    
        })
        .addCase(getUsers.fulfilled, (state,action)=>{
            state.users=action.payload.data
    
        })
        
    }
})

export const {}=todoSlice.actions

export default todoSlice.reducer