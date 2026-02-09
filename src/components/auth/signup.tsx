import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {Link} from "react-router-dom";

function Signup(){
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const navigate = useNavigate();


function handleSignup(){
localStorage.setItem("email", email)
localStorage.setItem("password", password)
navigate("/")
}

 return (
     <div>
         <h1>Signup Page</h1>
        <input type="email" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button onClick={handleSignup}>Signup</button>
        <p>Already have an account? <Link to="/">Login</Link></p>

     </div>
 );

}

export default Signup;