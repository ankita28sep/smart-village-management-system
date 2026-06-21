import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";
import { useLocation } from "react-router-dom";
function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const redirectPath = location.state?.from || "/dashboard";

    const handleLogin = async (e) => {

        e.preventDefault();
        if (email === "" || password === "") {
            alert("Please fill all the fields");
            return;
        }
        try {
            const response = await API.post("/auth/login",
                { email: email, password: password });
            const token = response.data;
            localStorage.setItem("token", token);

            console.log("Stored token:", token);
            alert("Login successful");


            navigate(redirectPath);
        } catch (error) {
            console.error("Login failed:", error);
            alert("Login failed. Please check your credentials.");
        }


    }
    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <center>

                <h1>Login</h1>
                <input
                    type="email"
                    placeholder="enter email"
                    onChange={(e) => setEmail(e.target.value)}

                />

                <br></br>
                <br></br>
                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br></br>
                <br></br>
                <button
                    type="submit"
                    onClick={handleLogin}
                    className="btn btn-primary">Login
                </button>
                <br /><br />
                <p>Don't have an account?</p>
                <a href="/register" onClick={() => {
                    navigate("/Register");
                }}>register here</a>
            </center>
        </div>
    )
}
export default Login;