function LoginForm() {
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
        <input type="text" placeholder="Enter username" style={inputStyle} /><br></br>

        <h3>Password</h3><br></br>
        <input type="password" placeholder="Enter password" style={inputStyle} /><br></br>

        <button style={buttonStyle}>Login</button>
      </div>
    </div>
  );
}

export default LoginForm;