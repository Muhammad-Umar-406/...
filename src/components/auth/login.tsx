import {Link} from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Login() {
 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");
 const navigate = useNavigate();

var storedEmail = localStorage.getItem("email");
var storedPassword = localStorage.getItem("password");
    
 function handleLogin(){
    
    if(email.includes("admin") && password === storedPassword){
        console.log("admin logged in");
        navigate("/admin");
    }
    else if(email === storedEmail&& password === storedPassword){
        console.log("user logged in");
        navigate("/user");
    }
    else{
        alert("Invalid Credentials");
    }
 }


    return (
        <div>
            <h1>Login Page</h1>
            <input type="email" placeholder="email" onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" placeholder="password" onChange={(e) => setPassword(e.target.value)}/>
            <input type="checkbox" placeholder="role" onChange={(e) => setEmail(e.target.value)}/>
            <input type="che" placeholder="role" onChange={(e) => setEmail(e.target.value)}/>
            <button onClick={handleLogin}>Login</button>
            <p>Don't have an account? <Link to="/signup">Signup</Link></p>
        </div>
    );
}


export default Login;