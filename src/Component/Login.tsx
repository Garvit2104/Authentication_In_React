// components/Login.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const Login = () => {
  const { dispatch, state } = useAuth();
  const navigate = useNavigate();

  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput({ ...input, 
                [e.target.name]: e.target.value });
  };    

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.email || !input.password) return;

    dispatch({ type: "LOGIN_START" });

    try {
      // Fake API
      const response = {
        token: JSON.stringify({...input}),
        email: input.email,
      };

      localStorage.setItem("user", response.token);
      const authToken = localStorage.getItem("user");

      if(authToken){
          dispatch({
            type: "LOGIN_SUCCESS",
            payload: {
              user: response.email,
              token: response.token,
            },
          });
    
        }

      navigate("/dashboard");
    } catch {
      dispatch({
        type: "LOGIN_FAILURE",
        payload: "Login failed",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
    <div>
        <label>User Name</label>
        <input name="email" type="email" onChange={handleChange} />

    </div>
    <div>
        <label>Password</label>
        <input name="password" type="password" onChange={handleChange} />
    </div>

      <button type="submit" disabled={state.loading}>
        Login
      </button>

      {state.error && <p>{state.error}</p>}
    </form>
  );
};

export default Login;
