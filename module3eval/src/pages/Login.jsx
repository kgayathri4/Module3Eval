import { useContext,useState } from "react";
import {AuthContext} from "../context/AuthContext";
import {useNavigate} from "react-router-dom";
const Login=()=>{
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const {login}=useContext(AuthContext);
    const navigate=useNavigate();
    const handleSubmit=()=>{
        const user=login(email,password);
        if(user){
            alert("Invalid credentials");
            return;
        }
        if(user.role==="admin") navigate("/admin/dashboard");
        else navigate("/constomers/dashboard");
    };
    return(
        <div style={{padding:20}}>
            <h2>Login</h2>
            <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
            <br />
            <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
            <br />
            <button onClick={handleSubmit}>Login</button>
        </div>
    );
};

export default Login;