import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const change = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post(
        "/auth/hospital-login",
        data
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "role",
        "hospital-admin"
      );

      localStorage.setItem(
        "permissions",
        JSON.stringify(res.data.admin.permissions)
      );

      if (res.data.firstLogin) {
        navigate("/change-password");
      } else {
        navigate("/hospital-dashboard");
      }
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div className="login-page">
      <form
        className="login-card"
        onSubmit={login}
      >
        <h1>Hospital Admin Login</h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={change}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={change}
          required
        />

        <button type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;