import { createSlice } from "@reduxjs/toolkit"

const initialState={flag: false, name:"אורח", code:"", is_manager:false}
export const FlagSlice=createSlice({name:'flag', initialState, reducers:{
    change:(state)=>{
        state.flag=true
    },
    c_name:(state, action)=>{
        state.name=action.payload
    },
    c_password:(state, action)=>{
        state.code=action.payload
    },
    c_manager:(state)=>{
        state.is_manager=true
    }
}})
export const {change, c_name, c_password, c_manager}=FlagSlice.actions
export default FlagSlice.reducer