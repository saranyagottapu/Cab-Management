import axios from "axios";
import { useState } from "react"
import { useNavigate } from "react-router-dom";

function AddDriver(){
    const nav=useNavigate();
    const [form,setform]=useState(
        {
            name:"",
            email:"",
            cabType:""
        }
    )
    const change=(e) =>
    {
        setform({...form,[e.target.name]:e.target.value})
    }
    const submit=async (e)=>
    {
        const role=localStorage.getItem("role");
        const Hremail = localStorage.getItem("Hremail");
        try{
        e.preventDefault()
       const result=await axios.post('http://localhost:2022/api/adn/driver', form);

       console.log(result.data);
       console.log(role);
       
       alert(result.data)
        nav("/");
        }
        catch(err){
            alert(err);
        }
       
    }
    
    return(
    <>
        <h1>Add a Driver</h1>
        <p>Name:{form.name}</p>
        <p>DropLocation:{form.email}</p> 
        <p>CabType:{form.cabType}</p>
        <form onSubmit={submit}>
            <label>Name:</label>
            <input onChange={change} type="text" name="name" placeholder="enter name.."/><br/>
            <label>Email:</label>
            <input onChange={change} type="email" name="email" placeholder="enter email.."/><br/>
            <label>Role:</label>
            <select name="cabtype" onChange={change} required>
                    <option value="">Select cabtype</option>
                    <option value="cab">Cab</option>
                    <option value="van">Van</option>
                </select><br />
            <button type="submit">Add</button>
        </form>
        </>
    )
}
export default AddDriver