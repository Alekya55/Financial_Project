import { useState } from "react";
import googleimg from "../Images/googleimg.png";


export default  function Login(){
  const [input, setInput]=useState({
    email:"",
    password:""
  });

  const handleChange=(e)=>{
   const {name, value}=e.target;
  setInput((prev)=>({
    ...prev,
    [name]:value,
  }));

  };
  const handleSubmit=(e)=>{
         e.preventDefault();
  }
    return(
        <>
          <div className="login-box">
            <h1>welcome back!</h1>
             <form onSubmit={handleSubmit}>
                <input placeholder="Enter your email id"
                       name="email"
                       type="text"
                       value={input.email}
                       onChange={handleChange}
                      
                />
                <input placeholder="password"
                       name="password"
                       type="password"
                       value={input.password}
                       onChange={handleChange}

                />
                <h4 className="forget">Forget password?</h4>
                <button className="login-btn">Login</button>
             </form>
             <h5 className="or">or</h5>
             <button className="google-btn">
                <img
                  className="google-img"
                   src={googleimg}
                   alt="Google Logo"
                 />
                SignIn with Google 

                </button>
             <h5 className="signup">Don't have an account? Signup</h5>
          </div>
        </>
    )
}