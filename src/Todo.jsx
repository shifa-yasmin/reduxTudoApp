import React, { useState } from 'react'
import {useSelector,useDispatch} from "react-redux";
import { addTudo, deleteTudo, editTudo } from './tudoSlice';


const Todo = () => {
  const [input,setInput]=useState("");
  const [edit,setEdit]=useState(null)
  const dispatch=useDispatch();
  const tudos=useSelector((state)=>state.tudo.tudos);

     const HandleTodo=()=>{
      if(!input.trim())return;
       if(edit){
          dispatch(editTudo({
            id:edit,
            text:input,
          })),
          setEdit(null);
       }else{
        dispatch(addTudo(input));
       }
       setInput("")
     }

     const handleEdit=(item)=>{
      setInput(item.text),
      setEdit(item.id)
     }
  return (
    <div >
      <div style={{background:"pink", width:"200px", padding:"20px"}}>
      <h1>Tudo App</h1>
        <input value={input} placeholder='enter name' onChange={(e)=>setInput(e.target.value)}/>
        <br/><br/>
       <button onClick={HandleTodo}>{edit?"update":"Add"}</button>
        </div>
        <>
        {tudos.map((n)=>(
          <div style={{background:"purple", width:"200px", padding:"20px"}} key={n.id}>
          <h1>{n.text}</h1>

          <button onClick={()=>dispatch(handleEdit(n))}>Edit</button>
          <button onClick={()=>dispatch(deleteTudo(n.id))}>
            Delete
          </button>
          </div>
        ))}
        </>
    </div>
  )
}

export default Todo