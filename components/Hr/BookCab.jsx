import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookCab(){
   const nav=useNavigate();
    const [form,setform]=useState(
        {
            empName:"",
            dropLocation:"",
            pickup:"",
            pickupTime:"",
            cabtype:""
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
       const result=await axios.post(`http://localhost:2022/api/hr/book/${Hremail}`, form);

       console.log(result.data);
       console.log(role);
       
       alert(result.data)
        nav("/");
        }
        catch(err){
            alert(err.response.data);
        }
       
    }
    
    return(
    <>
        <h1>Book a Cab</h1>
        <p>Name:{form.empName}</p>
        <p>DropLocation:{form.dropLocation}</p> 
        <p>Pickup:{form.pickup}</p>
        <p>PickUp tIme:{form.pickupTime}</p>
        <p>CabType:{form.cabtype}</p>
        <form onSubmit={submit}>
            <label>Empname:</label>
            <input onChange={change} type="text" name="empName" placeholder="enter name.."/><br/>
            <label>DropLocation:</label>
            <input onChange={change} type="text" name="dropLocation" placeholder="enter dropLocation.."/><br/>
            <label>Pickup:</label>
            <input onChange={change} type="text" name="pickup" placeholder="enter pickup location.."/><br/>
            <label>Pickup time:</label>
            <input onChange={change} type="time" name="pickupTime" placeholder="enter pickupTime.."/><br/>
            <label>Role:</label>
            <select name="cabtype" onChange={change} required>
                    <option value="">Select cabtype</option>
                    <option value="cab">Cab</option>
                    <option value="van">Van</option>
                </select><br />
            <button type="submit">Book</button>
        </form>
        </>
    )
}
export default BookCab
