import {useState} from "react";
import axios from "axios";

function SignupForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/signup",
        {
          username,
          email,
          password,
        }
      );

      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const cardStyle = {
    width: "600px",
    margin: "50px auto",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
    textAlign: "center",
    backgroundColor: "#fff",
  };

  const inputStyle = {
    width: "100%",
    height: "40px",
    marginBottom: "15px",
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "16px",
    boxSizing: "border-box",
  };

  const headingStyle = {
    marginBottom: "20px",
  };

  const buttonStyle = {
    width: "100%",
    height: "40px",
    backgroundColor: "#2563EB",
    color: "white",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
  };

  

  return (
    <div style={{ backgroundColor: "#f5f5f5", minHeight: "100vh", paddingTop: "50px" }}>
      <div style={cardStyle}>
        <h1 style={headingStyle}>Signup Form</h1>

        <h3>Username</h3><br></br>
        <input type="text" 
        placeholder="Enter username" 
        style={inputStyle}
        value = {username}
        onChange = {(e) => setUsername(e.target.value)}
         /><br></br>

        <h3>Email</h3><br></br>
        <input type="email"
        placeholder="Enter email" 
        style={inputStyle} 
        value = {email}
        onChange = {(e) => setEmail(e.target.value)}
        /><br></br>

        <h3>Password</h3><br></br>
        <input type="password" 
        placeholder="Enter password" 
        style={inputStyle} 
        value = {password}
        onChange = {(e)=> setPassword(e.target.value)}
        /><br></br>

        <button style={buttonStyle} onClick = {handleSignup}>Create Account</button>
      </div>
    </div>
  );
}

export default SignupForm;