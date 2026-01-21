import React, { useState } from "react"

import axios from 'axios'
import { useNavigate } from "react-router-dom"
function Register(){
    const nav=useNavigate();
    const [form,setform]=useState(
        {
            username:"",
            email:"",
            password:"",
            role:""
        }
    )
    const change=(e) =>
    {
        setform({...form,[e.target.name]:e.target.value})
    }
    const submit=async (e)=>
    {
        try{
        e.preventDefault()
       const result=await axios.post('http://localhost:2022/api/user/register',form)
       console.log(result.data);
       console.log(result.status)
       alert(result.data)
       
        }
        catch(err){
            alert(err.response.data);
        }
        nav("/log");
    }
    
    return(
        <>
        <h1> Welcome to Registration page</h1>
        <p>Name:{form.username}</p>
        <p>Email:{form.email}</p> 
        <p>Password:{form.password}</p>
        <form onSubmit={submit}>
            <label>Username:</label>
            <input onChange={change} type="text" name="username" placeholder="enter name.."/><br/>
            <label>Email:</label>
            <input onChange={change} type="email" name="email" placeholder="enter email.."/><br/>
            <label>Password:</label>
            <input onChange={change} type="password" name="password" placeholder="enter password.."/><br/>
            <label>Role:</label>
            <select name="role" onChange={change} required>
                    <option value="">Select role</option>
                    <option value="admin">Admin</option>
                    <option value="hr">HR</option>
                    <option value="it">IT</option>
                    <option value="driver">Driver</option>
                </select><br />
            <button type="submit">Register</button>
        </form>
        </>
    
    )
}

export default Register