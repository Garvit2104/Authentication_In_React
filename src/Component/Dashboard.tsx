import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const Dashboard = () => {
  const { state, dispatch } = useAuth();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    dispatch({ type: "LOGOUT" });
    navigate("/login");
  };

  return (
    <div>
      <h1>Welcome {state.user}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;
