import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
function Register(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [role,setrole]=useState("");
    const [address,setaddress]=useState("");

    const navigate=useNavigate();
    const handleRegister=async(e)=>{
        e.preventDefault();
        if(name==="" || email==="" || password==="" || role==="" || address===""){
            alert("Please fill all the fields");
            return;
        }
        try{
            const response=await API.post("/auth/register",
            {
            name:name,
            email:email,
            password:password,
            role:role,
            address:address});
            console.log("data:",response.data);
            alert("Register successful");
            navigate("/Login");
        } catch (error) {
            console.error("Error:", error);
            alert("Registration failed");
        }
    }
    return(
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1> Register Page</h1>
            
                <input type="text" placeholder="username" onChange={(e) => setName(e.target.value)}></input>
                <br/><br/>
                <input type="email" placeholder="email" onChange={(e) => setEmail(e.target.value)}></input>
                <br/><br/>
                <input type="password" placeholder="password" onChange={(e) => setPassword(e.target.value)}></input>
                <br/><br/>
                <input type="text" placeholder="role" onChange={(e) => setrole(e.target.value)}></input>
                <br/><br/>
                <input type="text" placeholder="address" onChange={(e) => setaddress(e.target.value)}></input>
                <br/><br/>
                <button type="submit" className="btn btn-primary" onClick={handleRegister}>Register</button>

        </div>
    )
}
export default Register;