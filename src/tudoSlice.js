import { createSlice } from "@reduxjs/toolkit"

const initialState={
    tudos:[],
};
const tudoSlice=createSlice({
    name:"tudo",
    initialState,


    reducers:{
        addTudo:(state,action)=>{
          state.tudos.push({
            id:Date.now(),
            text:action.payload,
          });
        },
        deleteTudo:(state,action)=>{
            state.tudos=state.tudos.filter((item)=>item.id!==action.payload)
        },
        editTudo:(state,action)=>{
            state.tudos=state.tudos.map((item)=>item.id===action.payload.id?{
                ...item,
                text:action.payload.text,
            }:item);
        },
    },
});
export const {addTudo,deleteTudo,editTudo} =tudoSlice.actions;
export default tudoSlice.reducer

